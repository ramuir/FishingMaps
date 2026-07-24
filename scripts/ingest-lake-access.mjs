import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const OVERPASS_ENDPOINTS = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter',
]

const LAKES = [
  {
    id: 'lake-of-the-ozarks',
    name: 'Lake of the Ozarks',
    bbox: [37.95, -93.1, 38.38, -92.35],
  },
  {
    id: 'grand-lake-of-the-cherokees',
    name: 'Grand Lake of the Cherokees',
    bbox: [36.32, -95.33, 36.69, -94.62],
  },
]

function buildAccessQueryForBBox([south, west, north, east]) {
  const bbox = `${south},${west},${north},${east}`
  return `
[out:json][timeout:55];
(
  nwr["leisure"="slipway"](${bbox});
  nwr["man_made"="slipway"](${bbox});
  nwr["waterway"="access_point"](${bbox});
  nwr["leisure"="marina"](${bbox});
  nwr["leisure"="resort"](${bbox});
  nwr["tourism"="resort"](${bbox});
);
out center tags;
`
}

function getLatLon(element) {
  const lat = typeof element.lat === 'number' ? element.lat : typeof element.center?.lat === 'number' ? element.center.lat : null
  const lon = typeof element.lon === 'number' ? element.lon : typeof element.center?.lon === 'number' ? element.center.lon : null
  if (lat === null || lon === null) {
    return null
  }
  return { lat, lon }
}

function classifyAccessType(tags) {
  if (tags.leisure === 'marina') {
    return 'marina'
  }

  if (tags.leisure === 'resort' || tags.tourism === 'resort') {
    return 'resort'
  }

  return 'ramp'
}

function normalizeName(raw) {
  if (typeof raw !== 'string') {
    return null
  }

  const trimmed = raw.trim()
  if (!trimmed) {
    return null
  }

  return trimmed
}

function defaultNameForType(type, id) {
  if (type === 'marina') {
    return `Marina ${id}`
  }
  if (type === 'resort') {
    return `Resort ${id}`
  }
  return `Boat ramp ${id}`
}

function pointSignature(point) {
  return `${point.type}|${point.name.toLowerCase()}|${point.lat.toFixed(5)}|${point.lon.toFixed(5)}`
}

function summarizeTags(tags) {
  if (tags.leisure === 'marina') {
    return 'leisure=marina'
  }
  if (tags.leisure === 'resort') {
    return 'leisure=resort'
  }
  if (tags.tourism === 'resort') {
    return 'tourism=resort'
  }
  if (tags.leisure === 'slipway') {
    return 'leisure=slipway'
  }
  if (tags.man_made === 'slipway') {
    return 'man_made=slipway'
  }
  if (tags.waterway === 'access_point') {
    return 'waterway=access_point'
  }
  return 'unknown'
}

function toGeneratedPoint(element) {
  const coordinates = getLatLon(element)
  if (!coordinates) {
    return null
  }

  const tags = element?.tags ?? {}
  const type = classifyAccessType(tags)
  const rawName = normalizeName(tags.name)
  const name = rawName ?? defaultNameForType(type, `${element.type}/${element.id}`)
  const tagSummary = summarizeTags(tags)
  const noteSegments = [`Auto-ingested from OpenStreetMap (${tagSummary}).`]

  if (typeof tags.operator === 'string' && tags.operator.trim()) {
    noteSegments.push(`Operator: ${tags.operator.trim()}.`)
  }

  if (typeof tags.fee === 'string' && tags.fee.trim()) {
    noteSegments.push(`Fee: ${tags.fee.trim()}.`)
  }

  if (typeof tags.access === 'string' && tags.access.trim()) {
    noteSegments.push(`Access: ${tags.access.trim()}.`)
  }

  return {
    name,
    type,
    lat: coordinates.lat,
    lon: coordinates.lon,
    note: noteSegments.join(' '),
  }
}

function dedupe(points) {
  const unique = []
  const seen = new Set()

  for (const point of points) {
    const signature = pointSignature(point)
    if (seen.has(signature)) {
      continue
    }

    seen.add(signature)
    unique.push(point)
  }

  return unique.sort((a, b) => {
    if (a.type !== b.type) {
      return a.type.localeCompare(b.type)
    }
    return a.name.localeCompare(b.name)
  })
}

async function fetchOverpassElements(query) {
  const encodedQuery = encodeURIComponent(query)
  let lastError = null

  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const response = await fetch(`${endpoint}?data=${encodedQuery}`, {
        method: 'GET',
        headers: {
          Accept: 'application/json,text/plain,*/*',
          'User-Agent': 'FishingMapsAccessIngest/1.0',
        },
      })

      if (!response.ok) {
        lastError = new Error(`HTTP ${response.status} from ${endpoint}`)
        continue
      }

      const payload = await response.json()
      if (!Array.isArray(payload?.elements)) {
        lastError = new Error(`Unexpected payload from ${endpoint}`)
        continue
      }

      return {
        endpoint,
        elements: payload.elements,
      }
    } catch (error) {
      lastError = error
      continue
    }
  }

  throw lastError ?? new Error('No Overpass endpoint succeeded')
}

function renderOutput(datasetByLakeId, metadata) {
  return `export type GeneratedLakeAccessPoint = {\n  name: string\n  type: 'marina' | 'ramp' | 'resort'\n  lat: number\n  lon: number\n  note: string\n}\n\nexport type GeneratedLakeAccessDataset = Record<string, GeneratedLakeAccessPoint[]>\n\nexport const generatedLakeAccessMetadata = ${JSON.stringify(metadata, null, 2)} as const\n\nexport const generatedLakeAccessByLakeId: GeneratedLakeAccessDataset = ${JSON.stringify(datasetByLakeId, null, 2)}\n`
}

async function main() {
  const datasetByLakeId = {}
  const metadata = {
    generatedAtIso: new Date().toISOString(),
    source: 'OpenStreetMap Overpass API',
    queryTags: [
      'leisure=slipway',
      'man_made=slipway',
      'waterway=access_point',
      'leisure=marina',
      'leisure=resort',
      'tourism=resort',
    ],
    lakeEndpoints: {},
  }

  for (const lake of LAKES) {
    const query = buildAccessQueryForBBox(lake.bbox)
    const response = await fetchOverpassElements(query)

    metadata.lakeEndpoints[lake.id] = response.endpoint

    const points = response.elements
      .map((element) => toGeneratedPoint(element))
      .filter((point) => point !== null)

    datasetByLakeId[lake.id] = dedupe(points)
    console.log(`${lake.name}: ${datasetByLakeId[lake.id].length} points`) // eslint-disable-line no-console
  }

  const outputPath = path.resolve(process.cwd(), 'src/data/generatedLakeAccessPoints.ts')
  const output = renderOutput(datasetByLakeId, metadata)
  await writeFile(outputPath, output, 'utf8')
  console.log(`Wrote ${outputPath}`) // eslint-disable-line no-console
}

main().catch((error) => {
  console.error('Access ingest failed:', error) // eslint-disable-line no-console
  process.exit(1)
})
