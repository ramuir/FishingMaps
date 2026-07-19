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
  primarySpecies: string[]
  coreQuestions: string[]
  intelligenceFields: string[]
  accessPoints: LakeAccessPoint[]
  zones: LakeZone[]
  seasonalNotes: string[]
  updateCadence: string
  sourceNotes: string[]
}

export const lakeOfTheOzarks: LakeProfile = {
  id: 'lake-of-the-ozarks',
  name: 'Lake of the Ozarks',
  region: 'Central Missouri',
  state: ['Missouri'],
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
}

export const lakeProfiles: LakeProfile[] = [lakeOfTheOzarks]
