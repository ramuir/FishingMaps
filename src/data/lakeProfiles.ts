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
  coreQuestions: string[]
  intelligenceFields: string[]
  accessPoints: LakeAccessPoint[]
  zones: LakeZone[]
  seasonalNotes: string[]
  updateCadence: string
  sourceNotes: string[]
  extensions?: Record<string, unknown>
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
  coreQuestions: [
    'Which arms, coves, and main-channel stretches are most favorable right now?',
    'What launch, traffic, and wind conditions matter most for this trip window?',
    'Where are the practical access points, services, and hazard-adjacent areas?',
  ],
  intelligenceFields: [
    'Access points and services',
    'Mile-marker references',
    'Major coves and arm clusters',
    'Busy-time and holiday traffic risk',
    'Shoreline access constraints',
    'Water clarity and wind exposure by segment',
    'Seasonal presentation notes with provenance',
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
      name: 'Public ramp cluster example',
      type: 'ramp',
      lat: 38.167,
      lon: -92.635,
      note: 'Template entry for a verified public launch point and parking notes.',
    },
    {
      name: 'Marina/service hub example',
      type: 'marina',
      lat: 38.193,
      lon: -92.689,
      note: 'Template entry for fuel, bait, transient slip, and service context.',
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
  coreQuestions: [
    'Which creek arms and points are active by wind and bait movement right now?',
    'Which ramps and marinas stay practical for current trip timing and traffic?',
    'Which structural transitions (rock, timber, ledge) are highest-probability under current conditions?',
  ],
  intelligenceFields: [
    'Structure-first waypoint classes',
    'Wind-exposure by arm and point',
    'Ramp and marina operability notes',
    'Seasonal movement zones',
    'Source-attributed local pattern notes',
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
      name: 'Public ramp cluster example',
      type: 'ramp',
      lat: 36.475,
      lon: -94.98,
      note: 'Template ramp cluster entry for launch feasibility and parking notes.',
    },
    {
      name: 'Marina/service hub example',
      type: 'marina',
      lat: 36.448,
      lon: -94.973,
      note: 'Template marina entry for fuel, supplies, and service readiness.',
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

export const lakeProfiles: LakeProfile[] = [lakeOfTheOzarks, grandLakeOfTheCherokees]
