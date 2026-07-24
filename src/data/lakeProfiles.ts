import { generatedLakeAccessByLakeId } from './generatedLakeAccessPoints'

export type LakeAccessPoint = {
  name: string
  type: 'marina' | 'ramp' | 'resort' | 'bridge' | 'campground'
  lat: number
  lon: number
  note: string
}

export type LakeZone = {
  name: string
  description: string
}

export type LakeMileMarker = {
  marker: string
  lat: number
  lon: number
  note: string
}

export type LakeArmReference = {
  name: string
  lat: number
  lon: number
  note: string
}

export type LakeDetailTopic = {
  label: string
  answer: string
  mapFocus?: 'access' | 'resort' | 'marker' | 'mile-marker' | 'cove' | 'hotspot' | 'zone' | 'arm' | 'shoreline' | 'traffic' | 'structure' | 'wind'
}

export type LakeProfile = {
  id: string
  name: string
  region: string
  state: string[]
  mapCenter: [number, number]
  defaultZoom: number
  usgsSiteId?: string
  enabledCarouselPanes?: Array<'weather' | 'water-ops' | 'lake-profile' | 'saved-spots'>
  primarySpecies: string[]
  historicalFishingTips?: string[]
  detailTopics: LakeDetailTopic[]
  accessPoints: LakeAccessPoint[]
  mileMarkers?: LakeMileMarker[]
  majorArms?: LakeArmReference[]
  zones: LakeZone[]
  seasonalNotes: string[]
  updateCadence: string
  sourceNotes: string[]
  extensions?: Record<string, unknown>
}

function normalizeAccessName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ')
}

function distanceMeters(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const toRadians = (value: number) => (value * Math.PI) / 180
  const earthRadiusMeters = 6371000
  const dLat = toRadians(b.lat - a.lat)
  const dLon = toRadians(b.lon - a.lon)
  const lat1 = toRadians(a.lat)
  const lat2 = toRadians(b.lat)

  const haversine =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2

  return 2 * earthRadiusMeters * Math.asin(Math.min(1, Math.sqrt(haversine)))
}

function mergeGeneratedAccessPoints(lakeId: string, curatedPoints: LakeAccessPoint[]): LakeAccessPoint[] {
  const generatedPoints = generatedLakeAccessByLakeId[lakeId] ?? []
  if (!generatedPoints.length) {
    return curatedPoints
  }

  const merged = [...curatedPoints]

  for (const generated of generatedPoints) {
    if (generated.type !== 'marina' && generated.type !== 'ramp' && generated.type !== 'resort') {
      continue
    }

    const generatedName = normalizeAccessName(generated.name)
    const duplicate = merged.some((existing) => {
      if (existing.type !== generated.type) {
        return false
      }

      const existingName = normalizeAccessName(existing.name)
      if (existingName === generatedName) {
        return true
      }

      return distanceMeters(existing, generated) <= 120
    })

    if (duplicate) {
      continue
    }

    merged.push({
      name: generated.name,
      type: generated.type,
      lat: generated.lat,
      lon: generated.lon,
      note: generated.note,
    })
  }

  return merged
}

export const lakeOfTheOzarks: LakeProfile = {
  id: 'lake-of-the-ozarks',
  name: 'Lake of the Ozarks',
  region: 'Central Missouri',
  state: ['Missouri'],
  mapCenter: [-92.705, 38.205],
  defaultZoom: 9,
  usgsSiteId: '06926000',
  enabledCarouselPanes: ['weather', 'water-ops', 'lake-profile', 'saved-spots'],
  primarySpecies: ['Largemouth bass', 'Spotted bass', 'Crappie', 'Catfish'],
  historicalFishingTips: [
    'Protected coves and dock shade are often higher-value targets when traffic, wind, or bright conditions push fish off open water.',
    'Main-lake points and channel-adjacent structure matter when wind and bait movement are active.',
    'Busy recreation periods can shift the best bite windows toward early, late, or less-traveled pockets.',
  ],
  detailTopics: [
    {
      label: 'Boat ramps',
      answer: 'Show mapped boat ramp references first. Verify public access, launch status, fees, and current operability before relying on a location.',
      mapFocus: 'access',
    },
    {
      label: 'Resorts',
      answer: 'Resort locations should be tracked separately from ramps so lodging and launch planning are not mixed together.',
      mapFocus: 'resort',
    },
    {
      label: 'Known good fishing spots (research)',
      answer: 'This is a research queue for source-attributed, repeatable fishing spots that still need validation before map activation.',
      mapFocus: 'hotspot',
    },
    {
      label: 'Mile-marker references',
      answer: 'Mile markers are most useful for main-channel orientation and traffic talk, especially on the lower and mid-lake stretches.',
      mapFocus: 'mile-marker',
    },
    {
      label: 'Major coves and arm clusters',
      answer: 'Protected coves and major arms are strong starting zones when wind or traffic pushes fish out of open water.',
      mapFocus: 'arm',
    },
    {
      label: 'Busy-time and holiday traffic risk',
      answer: 'Weekend and holiday traffic can change both access and bite timing; early and late windows usually help.',
      mapFocus: 'traffic',
    },
    {
      label: 'Shoreline access constraints',
      answer: 'Shoreline access varies by stretch, so point-specific launch and bank access should be verified before planning around them.',
      mapFocus: 'shoreline',
    },
    {
      label: 'Water clarity and wind exposure by segment',
      answer: 'Wind-exposed main-lake segments mix and stain faster, while protected arms and pockets hold more stable water.',
      mapFocus: 'wind',
    },
  ],
  accessPoints: [
    {
      name: 'Bagnell Dam access area',
      type: 'bridge',
      lat: 38.208,
      lon: -92.627,
      note: 'Reference point for the lower lake and a useful orientation landmark.',
    },
    {
      name: 'Lower-lake ramp west',
      type: 'ramp',
      lat: 38.1738439,
      lon: -92.6896521,
      note: 'OpenStreetMap slipway coordinate on the lower lake.',
    },
    {
      name: 'Lower-lake ramp east',
      type: 'ramp',
      lat: 38.1867765,
      lon: -92.6915618,
      note: 'OpenStreetMap slipway coordinate near the lower lake main corridor.',
    },
    {
      name: 'Main-channel ramp',
      type: 'ramp',
      lat: 38.1997958,
      lon: -92.6190477,
      note: 'OpenStreetMap slipway coordinate near the main channel.',
    },
    {
      name: 'Lower-lake public ramp west bank',
      type: 'ramp',
      lat: 38.1731536,
      lon: -92.7332525,
      note: 'OpenStreetMap slipway with access=yes and fee=no in the source tags.',
    },
    {
      name: 'Mid-lake ramp',
      type: 'ramp',
      lat: 38.1906854,
      lon: -92.6026036,
      note: 'OpenStreetMap slipway coordinate on the mid-lake stretch.',
    },
    {
      name: 'Lower-lake ramp south',
      type: 'ramp',
      lat: 38.1892702,
      lon: -92.6885042,
      note: 'OpenStreetMap slipway coordinate near the lower-lake bend.',
    },
    {
      name: 'Lower-lake ramp north',
      type: 'ramp',
      lat: 38.2053906,
      lon: -92.7449,
      note: 'OpenStreetMap slipway coordinate on the western lower lake.',
    },
  ],
  mileMarkers: [
    {
      marker: 'MM 0',
      lat: 38.2014,
      lon: -92.6258,
      note: 'Bagnell Dam point zero for LOTO mile-marker numbering.',
    },
    {
      marker: 'MM 6',
      lat: 38.2031,
      lon: -92.7093,
      note: 'Main-channel reference near the Gravois Arm junction area.',
    },
    {
      marker: 'MM 19',
      lat: 38.1451,
      lon: -92.6548,
      note: 'Grand Glaize Bridge reference marker area.',
    },
    {
      marker: 'MM 26',
      lat: 38.1342,
      lon: -92.8028,
      note: 'Hurricane Deck Bridge reference marker area.',
    },
    {
      marker: 'MM 31',
      lat: 38.0772,
      lon: -92.8364,
      note: 'Main-channel reference near the Niangua Arm junction.',
    },
  ],
  majorArms: [
    {
      name: 'Osage Arm / Main Channel',
      lat: 38.15976,
      lon: -92.75631,
      note: 'User-provided main-channel reference coordinate.',
    },
    {
      name: 'Grand Glaize Arm',
      lat: 38.09976,
      lon: -92.59324,
      note: 'User-provided arm reference coordinate.',
    },
    {
      name: 'Big Niangua Arm',
      lat: 38.0292,
      lon: -92.82852,
      note: 'User-provided arm reference coordinate.',
    },
    {
      name: 'Little Niangua Arm',
      lat: 38.06031,
      lon: -92.85463,
      note: 'User-provided arm reference coordinate.',
    },
    {
      name: 'Gravois Arm',
      lat: 38.258,
      lon: -92.806,
      note: 'User-provided arm reference coordinate.',
    },
  ],
  zones: [
    {
      name: 'Lower lake',
      description: 'Higher traffic, stronger orientation value, and useful for dam-proximate conditions.',
    },
    {
      name: 'Main channel',
      description: 'Best for navigation context, wind exposure, and major movement corridors.',
    },
    {
      name: 'Primary arms and coves',
      description: 'Good candidate areas for seasonal focus, shade, and local pattern notes.',
    },
  ],
  seasonalNotes: [
    'Spring: prioritize warming coves, protected pockets, and post-front recovery behavior.',
    'Summer: emphasize traffic, shade, docks, and wind-managed presentations.',
    'Fall: track bait movement, clearer-water edges, and transition zones.',
    'Winter: reduce the active set to the most reliable deep-water and stable-condition segments.',
  ],
  updateCadence: 'Refresh conditions daily and access notes whenever a source changes or new field observations are logged.',
  sourceNotes: [
    'Treat external sources as untrusted until verified.',
    'Prefer source-attributed notes over generic summaries.',
    'Mile-marker and major-arm reference coordinates include user-provided points from public web sources; keep as curated navigation references, not legal survey coordinates.',
    'Use the same schema for a second Midwest lake before adding lake-specific fields.',
  ],
  extensions: {
    lakeCode: 'LOTO',
    primaryDam: 'Bagnell Dam',
  },
}

export const grandLakeOfTheCherokees: LakeProfile = {
  id: 'grand-lake-of-the-cherokees',
  name: 'Grand Lake of the Cherokees',
  region: 'Northeast Oklahoma',
  state: ['Oklahoma'],
  mapCenter: [-94.95, 36.49],
  defaultZoom: 9,
  enabledCarouselPanes: ['weather', 'lake-profile', 'saved-spots'],
  primarySpecies: ['Largemouth bass', 'Spotted bass', 'Crappie', 'Catfish', 'White bass'],
  historicalFishingTips: [
    'Wind-blown points and creek-arm transitions are often better starting points than calm dead-water areas.',
    'Shallow-to-deep structure changes can matter more than exact map labels when bait and wind are moving.',
    'If current is present, look for current breaks, protected edges, and areas where bait can bunch up.',
  ],
  detailTopics: [
    {
      label: 'Structure-first waypoint classes',
      answer: 'Rock, timber, and ledge transitions are core targets, especially near creek entries and travel corridors.',
      mapFocus: 'structure',
    },
    {
      label: 'Wind-exposure by arm and point',
      answer: 'Wind-blown points and transitions are often better starting points than calm dead-water on active days.',
      mapFocus: 'wind',
    },
    {
      label: 'Boat ramps',
      answer: 'Show mapped boat ramp references first. Verify public access, launch status, fees, and current operability before relying on a location.',
      mapFocus: 'access',
    },
    {
      label: 'Resorts',
      answer: 'Resort locations should be tracked separately from ramps so lodging and launch planning are not mixed together.',
      mapFocus: 'resort',
    },
    {
      label: 'Known good fishing spots (research)',
      answer: 'This is a research queue for source-attributed, repeatable fishing spots that still need validation before map activation.',
      mapFocus: 'hotspot',
    },
    {
      label: 'Seasonal movement zones',
      answer: 'Lower lake, mid-lake arms, and upper riverine stretches each support different seasonal movement patterns.',
      mapFocus: 'arm',
    },
    {
      label: 'Source-attributed local pattern notes',
      answer: 'Local pattern notes should remain source-attributed and specific to the lake or trip window.',
      mapFocus: 'zone',
    },
  ],
  accessPoints: [
    {
      name: 'Pensacola Dam reference area',
      type: 'bridge',
      lat: 36.515,
      lon: -95.034,
      note: 'Reference orientation point near lower-lake dam influence.',
    },
    {
      name: 'Lower-lake ramp east',
      type: 'ramp',
      lat: 36.4773168,
      lon: -95.0257775,
      note: 'OpenStreetMap slipway coordinate from the lower lake corridor.',
    },
    {
      name: 'Lower-lake ramp north',
      type: 'ramp',
      lat: 36.512228,
      lon: -94.9858516,
      note: 'OpenStreetMap slipway coordinate near the dam-influenced section.',
    },
  ],
  zones: [
    {
      name: 'Lower lake',
      description: 'Open-water influence with stronger wind exposure and navigation emphasis.',
    },
    {
      name: 'Mid-lake creek arms',
      description: 'Key transition zones for seasonal movement and structure targeting.',
    },
    {
      name: 'Upper riverine segments',
      description: 'Higher color/current variability and changing shallow structure opportunities.',
    },
  ],
  seasonalNotes: [
    'Spring: target protected spawning pockets and first break transitions nearby.',
    'Summer: prioritize structure shade windows and low-light feeding edges.',
    'Fall: focus bait migration routes, wind-blown banks, and creek-entry points.',
    'Winter: narrow efforts to stable deeper structure and reliable current breaks.',
  ],
  updateCadence: 'Refresh weather and access conditions daily; update structure notes with verified field observations.',
  sourceNotes: [
    'Treat all external lake data as provisional until source and timestamp are clear.',
    'Use the same core schema while allowing lake-specific extension fields.',
    'Prefer practical fishing decisions over encyclopedic lake coverage.',
  ],
  extensions: {
    lakeCode: 'GRDA',
    damContext: 'Pensacola Dam operations may affect local conditions.',
  },
}

lakeOfTheOzarks.accessPoints = mergeGeneratedAccessPoints(lakeOfTheOzarks.id, lakeOfTheOzarks.accessPoints)
grandLakeOfTheCherokees.accessPoints = mergeGeneratedAccessPoints(grandLakeOfTheCherokees.id, grandLakeOfTheCherokees.accessPoints)

export const lakeProfiles: LakeProfile[] = [lakeOfTheOzarks, grandLakeOfTheCherokees]
