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

function buildHotspotQueryForBBox([south, west, north, east]) {
  const bbox = `${south},${west},${north},${east}`
  return `
[out:json][timeout:55];
(
  nwr["leisure"="fishing"](${bbox});
  nwr["fishing"="yes"](${bbox});
  nwr["man_made"="pier"](${bbox});
  nwr["waterway"="dam"](${bbox});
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

function normalizeName(raw) {
  if (typeof raw !== 'string') {
    return null
  }

  const trimmed = raw.trim()
  return trimmed || null
}

function classifyCandidate(tags) {
  if (tags.leisure === 'fishing') {
    return {
      confidence: 'medium',
      reason: 'leisure=fishing',
      titlePrefix: 'Fishing area',
    }
  }

  if (tags.fishing === 'yes' && tags.man_made === 'pier') {
    return {
      confidence: 'medium',
      reason: 'man_made=pier + fishing=yes',
      titlePrefix: 'Pier fishing area',
    }
  }

  if (tags.fishing === 'yes') {
    return {
      confidence: 'low',
      reason: 'fishing=yes',
      titlePrefix: 'Fishing-permitted area',
    }
  }

  if (tags.waterway === 'dam') {
    return {
      confidence: 'low',
      reason: 'waterway=dam',
      titlePrefix: 'Dam-adjacent structure',
    }
  }

  return {
    confidence: 'low',
    reason: 'unclassified',
    titlePrefix: 'Fishing candidate',
  }
}

function pointSignature(candidate) {
  return `${candidate.lakeId}|${candidate.title.toLowerCase()}|${candidate.lat.toFixed(5)}|${candidate.lon.toFixed(5)}`
}

function summarizeTags(tags) {
  if (tags.leisure === 'fishing') {
    return 'leisure=fishing'
  }
  if (tags.fishing === 'yes' && tags.man_made === 'pier') {
    return 'man_made=pier + fishing=yes'
  }
  if (tags.fishing === 'yes') {
    return 'fishing=yes'
  }
  if (tags.waterway === 'dam') {
    return 'waterway=dam'
  }
  return 'unknown'
}

function toCandidate(lakeId, element) {
  const coordinates = getLatLon(element)
  if (!coordinates) {
    return null
  }

  const tags = element?.tags ?? {}
  const classification = classifyCandidate(tags)
  const rawName = normalizeName(tags.name)
  const title = rawName ?? `${classification.titlePrefix} ${element.type}/${element.id}`
  const tagSummary = summarizeTags(tags)

  return {
    title,
    lakeId,
    lat: coordinates.lat,
    lon: coordinates.lon,
    confidence: classification.confidence,
    summary: `Auto-ingested research candidate from OpenStreetMap (${tagSummary}). Validate with tournament or agency sources before map activation.`,
    sources: [
      {
        label: 'OpenStreetMap Overpass candidate',
        url: 'https://wiki.openstreetmap.org/wiki/Overpass_API',
        sourceType: 'community',
      },
    ],
  }
}

function dedupe(candidates) {
  const unique = []
  const seen = new Set()

  for (const candidate of candidates) {
    const signature = pointSignature(candidate)
    if (seen.has(signature)) {
      continue
    }

    seen.add(signature)
    unique.push(candidate)
  }

  return unique.sort((a, b) => {
    if (a.confidence !== b.confidence) {
      return a.confidence.localeCompare(b.confidence)
    }
    return a.title.localeCompare(b.title)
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
          'User-Agent': 'FishingMapsHotspotIngest/1.0',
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

function renderOutput(datasetByLakeId) {
  return `export type GeneratedHotspotCandidate = {\n  title: string\n  lakeId: string\n  lat: number\n  lon: number\n  confidence: 'low' | 'medium' | 'high'\n  summary: string\n  sources: Array<{\n    label: string\n    url: string\n    sourceType: 'state-agency' | 'tournament' | 'guide-report' | 'community'\n  }>\n}\n\nexport const generatedHotspotCandidatesByLakeId: Record<string, GeneratedHotspotCandidate[]> = ${JSON.stringify(datasetByLakeId, null, 2)}\n`
}

async function main() {
  const datasetByLakeId = {}

  for (const lake of LAKES) {
    const query = buildHotspotQueryForBBox(lake.bbox)
    const response = await fetchOverpassElements(query)

    const candidates = response.elements
      .map((element) => toCandidate(lake.id, element))
      .filter((candidate) => candidate !== null)

    datasetByLakeId[lake.id] = dedupe(candidates)
    console.log(`${lake.name}: ${datasetByLakeId[lake.id].length} hotspot candidates via ${response.endpoint}`) // eslint-disable-line no-console
  }

  const outputPath = path.resolve(process.cwd(), 'src/data/generatedHotspotCandidates.ts')
  const output = renderOutput(datasetByLakeId)
  await writeFile(outputPath, output, 'utf8')
  console.log(`Wrote ${outputPath}`) // eslint-disable-line no-console
}

main().catch((error) => {
  console.error('Hotspot ingest failed:', error) // eslint-disable-line no-console
  process.exit(1)
})
