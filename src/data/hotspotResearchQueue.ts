import { generatedHotspotCandidatesByLakeId } from './generatedHotspotCandidates'

export type HotspotEvidenceSource = {
  label: string
  url: string
  sourceType: 'state-agency' | 'tournament' | 'guide-report' | 'community'
}

export type HotspotResearchCandidate = {
  title: string
  lakeId: string
  lat: number
  lon: number
  confidence: 'low' | 'medium' | 'high'
  summary: string
  sources: HotspotEvidenceSource[]
}

export const hotspotResearchQueueByLakeId: Record<string, HotspotResearchCandidate[]> = {
  'lake-of-the-ozarks': generatedHotspotCandidatesByLakeId['lake-of-the-ozarks'] ?? [],
  'grand-lake-of-the-cherokees': generatedHotspotCandidatesByLakeId['grand-lake-of-the-cherokees'] ?? [],
}

export const hotspotResearchSourceBacklog: Record<string, HotspotEvidenceSource[]> = {
  'lake-of-the-ozarks': [
    {
      label: 'Missouri Department of Conservation - fishing map experience',
      url: 'https://experience.arcgis.com/experience/d1890b4248bd4c91b6275cfad2eea0b3',
      sourceType: 'state-agency',
    },
    {
      label: 'Overpass candidate tags for access-adjacent fishing locations',
      url: 'https://wiki.openstreetmap.org/wiki/Tag:waterway=access_point',
      sourceType: 'community',
    },
  ],
  'grand-lake-of-the-cherokees': [
    {
      label: 'Overpass candidate tags for access-adjacent fishing locations',
      url: 'https://wiki.openstreetmap.org/wiki/Tag:waterway=access_point',
      sourceType: 'community',
    },
  ],
}
