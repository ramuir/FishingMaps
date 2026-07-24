export type GeneratedHotspotCandidate = {
  title: string
  lakeId: string
  lat: number
  lon: number
  confidence: 'low' | 'medium' | 'high'
  summary: string
  sources: Array<{
    label: string
    url: string
    sourceType: 'state-agency' | 'tournament' | 'guide-report' | 'community'
  }>
}

export const generatedHotspotCandidatesByLakeId: Record<string, GeneratedHotspotCandidate[]> = {
  "lake-of-the-ozarks": [
    {
      "title": "Bagnell Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2033196,
      "lon": -92.6253049,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Bittle Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.3566985,
      "lon": -92.4618512,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Boat dock",
      "lakeId": "lake-of-the-ozarks",
      "lat": 37.9739165,
      "lon": -92.7750904,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Bockelman Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.3700242,
      "lon": -93.0801996,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Burkle Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.3570114,
      "lon": -92.5572235,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Burton Duenke Lake Number 3 Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1292046,
      "lon": -92.696916,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Burton Duenke Lake Number 5 Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1295822,
      "lon": -92.6949808,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Burton Duenke Lake Number 6 Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1399781,
      "lon": -92.7047559,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Butzer Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2769299,
      "lon": -92.3786346,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Dennis Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.343359,
      "lon": -92.9685298,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12324260",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2062082,
      "lon": -92.7482512,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12324264",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2063439,
      "lon": -92.7492438,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12329200",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2061681,
      "lon": -92.749988,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12330272",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2080981,
      "lon": -92.7493967,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12330273",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.207951,
      "lon": -92.7473004,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12386859",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1794773,
      "lon": -92.6440946,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12529890",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1359315,
      "lon": -92.6406558,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12548160",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1410912,
      "lon": -92.6964287,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12548161",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1408766,
      "lon": -92.6968738,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate relation/12548163",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1412596,
      "lon": -92.6969251,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021545102",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1727854,
      "lon": -92.9771423,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021547578",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1729024,
      "lon": -92.9772886,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021620657",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1730223,
      "lon": -92.9774408,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021620659",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1731685,
      "lon": -92.9777248,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021620661",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1734029,
      "lon": -92.9776624,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021620663",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1733717,
      "lon": -92.9774874,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021620665",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1733741,
      "lon": -92.9773248,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021621093",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1733149,
      "lon": -92.9770678,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021621095",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1732363,
      "lon": -92.9768017,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1021621097",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1732925,
      "lon": -92.9763899,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117201633",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0336258,
      "lon": -92.8357605,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117597756",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0369713,
      "lon": -92.8290683,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117597761",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.028581,
      "lon": -92.8317033,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117597777",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0369953,
      "lon": -92.8286344,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117597782",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0286163,
      "lon": -92.8315826,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117597787",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0288026,
      "lon": -92.831791,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117597802",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0288667,
      "lon": -92.8316937,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117597806",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0368599,
      "lon": -92.8290543,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/117597809",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0368528,
      "lon": -92.8286157,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1289269502",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2688913,
      "lon": -92.924999,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1289269503",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2688502,
      "lon": -92.9250147,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1309066721",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2020242,
      "lon": -92.6307017,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1309066724",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2018732,
      "lon": -92.6310367,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359451825",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.118747,
      "lon": -92.6642068,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359451841",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1149372,
      "lon": -92.6678994,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359451842",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1153001,
      "lon": -92.6685384,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359451843",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1150662,
      "lon": -92.6683035,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359451844",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1152463,
      "lon": -92.6687475,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359451847",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1155293,
      "lon": -92.6688533,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359451855",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1156331,
      "lon": -92.6697024,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359713047",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0740771,
      "lon": -92.5762887,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359713048",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0741832,
      "lon": -92.5763617,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1359713053",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0757433,
      "lon": -92.5756247,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368444936",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2530974,
      "lon": -92.7364681,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368444937",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2530982,
      "lon": -92.73659,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368447874",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.309819,
      "lon": -92.8179564,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368447875",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.309923,
      "lon": -92.8179188,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368447877",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.3097474,
      "lon": -92.8186097,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368459462",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2425841,
      "lon": -93.0101497,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368459463",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2426061,
      "lon": -93.0102726,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368459464",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2421853,
      "lon": -93.0101191,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1368459466",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2421245,
      "lon": -93.0102119,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1379211944",
      "lakeId": "lake-of-the-ozarks",
      "lat": 37.9754212,
      "lon": -92.7754303,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1409272035",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1254026,
      "lon": -92.717561,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1409272036",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1260273,
      "lon": -92.7173059,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1409272047",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1265636,
      "lon": -92.7171274,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1418953878",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2131186,
      "lon": -93.0277913,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830508",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1811468,
      "lon": -92.6782026,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830515",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1757958,
      "lon": -92.6767559,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830521",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.177347,
      "lon": -92.6760595,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830527",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1785799,
      "lon": -92.6878175,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830532",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1786982,
      "lon": -92.6817171,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830542",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1771144,
      "lon": -92.6762433,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830547",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1806721,
      "lon": -92.6809001,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830556",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1790194,
      "lon": -92.6830858,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830561",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.176362,
      "lon": -92.6900115,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830566",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1768713,
      "lon": -92.6764924,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830567",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1787442,
      "lon": -92.6865427,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830579",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1762727,
      "lon": -92.6905626,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1467830587",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1760439,
      "lon": -92.6910937,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782525",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1943084,
      "lon": -92.6501778,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782526",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.194695,
      "lon": -92.649826,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782530",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.195044,
      "lon": -92.6490189,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782535",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.201283,
      "lon": -92.6450455,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782536",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.199169,
      "lon": -92.6463805,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782537",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1999015,
      "lon": -92.6465835,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782538",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2022612,
      "lon": -92.6439579,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782539",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2001254,
      "lon": -92.6458806,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782540",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1986338,
      "lon": -92.645584,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782541",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2019103,
      "lon": -92.6443818,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782542",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2015974,
      "lon": -92.6447271,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1526782543",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.200516,
      "lon": -92.64589,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634259",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1764898,
      "lon": -92.6487161,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634260",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1785062,
      "lon": -92.6491344,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634261",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1780445,
      "lon": -92.6488478,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634262",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1776189,
      "lon": -92.6485847,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634263",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1771431,
      "lon": -92.6484184,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634264",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1767529,
      "lon": -92.6482713,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634270",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1762324,
      "lon": -92.7034177,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634271",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1765666,
      "lon": -92.7031554,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634272",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1769213,
      "lon": -92.7029855,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634273",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1773347,
      "lon": -92.7028375,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634274",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1777573,
      "lon": -92.7030963,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634275",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1778898,
      "lon": -92.703613,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634282",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1692796,
      "lon": -92.687043,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634283",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1689135,
      "lon": -92.6868944,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634284",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1685481,
      "lon": -92.6867409,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1528634285",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1681663,
      "lon": -92.6866814,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873732",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2111977,
      "lon": -92.665381,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873736",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2098658,
      "lon": -92.6627395,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873757",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2101602,
      "lon": -92.662931,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873758",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2105595,
      "lon": -92.6630169,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873762",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2108704,
      "lon": -92.6653165,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873764",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2098987,
      "lon": -92.6628631,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873768",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2103034,
      "lon": -92.6630137,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873780",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2099414,
      "lon": -92.6625991,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873786",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2100231,
      "lon": -92.6624748,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873788",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2110677,
      "lon": -92.6653113,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873789",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2113559,
      "lon": -92.6654614,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873796",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2100071,
      "lon": -92.6629604,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1532873798",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2099314,
      "lon": -92.6629459,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1537218124",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1264803,
      "lon": -92.7193326,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/288268865",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1032387,
      "lon": -92.6320057,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/288268866",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1030346,
      "lon": -92.6323898,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/288268867",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1028665,
      "lon": -92.6328651,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/288268868",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1027342,
      "lon": -92.6333765,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/288268869",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1028552,
      "lon": -92.6338782,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/744417616",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1687967,
      "lon": -92.7499541,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/911697868",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2118984,
      "lon": -92.7151401,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing pier",
      "lakeId": "lake-of-the-ozarks",
      "lat": 37.9740172,
      "lon": -92.7746395,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Good Oak Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1984144,
      "lon": -92.7172566,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Harbor Towne Dock G",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.215361,
      "lon": -92.6428571,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Harbor Towne Dock H",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2151367,
      "lon": -92.6423968,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Harbor Towne Dock I",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2149936,
      "lon": -92.6419092,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Harbor Towne Dock J",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2148279,
      "lon": -92.6414198,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Helton Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1650355,
      "lon": -92.418513,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Indian Creek Hills Incorporated Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.3004093,
      "lon": -92.7273637,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Lafayette Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2531872,
      "lon": -92.8059861,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Lake Placid Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.379799,
      "lon": -93.0723945,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Lakeside Deck",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1259545,
      "lon": -92.717866,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Munson Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.3500317,
      "lon": -92.4785181,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Number 741 Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.198362,
      "lon": -93.0118621,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Osage Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2041275,
      "lon": -92.6237372,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Paradise Marina & WaterSports",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2017454,
      "lon": -92.6313883,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Paradise Marina & WaterSports",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2014269,
      "lon": -92.631248,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Procks Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.211702,
      "lon": -92.3951798,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Steinberg Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.0117017,
      "lon": -92.6918501,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Town-N-Country Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.2733653,
      "lon": -92.5751856,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Truman Helton Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1993806,
      "lon": -92.467823,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Yows Lake Dam",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.378362,
      "lon": -92.6585223,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Margaritaville Dock A",
      "lakeId": "lake-of-the-ozarks",
      "lat": 38.1286027,
      "lon": -92.7161395,
      "confidence": "medium",
      "summary": "Auto-ingested research candidate from OpenStreetMap (man_made=pier + fishing=yes). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    }
  ],
  "grand-lake-of-the-cherokees": [
    {
      "title": "Eastern Oklahoma Hospital Dam",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6770564,
      "lon": -95.1186915,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Eucha Dam",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.3750844,
      "lon": -94.9352343,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1098351868",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4256716,
      "lon": -95.1695792,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415099",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4810883,
      "lon": -95.0056206,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415100",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4811501,
      "lon": -95.0053276,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415101",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4811495,
      "lon": -95.0052199,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415102",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4811469,
      "lon": -95.0052736,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415103",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4811837,
      "lon": -95.004639,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415104",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4811932,
      "lon": -95.0044448,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415105",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4812781,
      "lon": -95.0042651,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415106",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.481363,
      "lon": -95.0039298,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415107",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.481398,
      "lon": -95.0036311,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415108",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4814356,
      "lon": -95.0034199,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415109",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4814396,
      "lon": -95.0033109,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415110",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4817526,
      "lon": -94.9987179,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415111",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4819815,
      "lon": -94.9995407,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415112",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4820741,
      "lon": -94.9996091,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415113",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4821731,
      "lon": -95.0002598,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415114",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4821788,
      "lon": -94.999881,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415115",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.481459,
      "lon": -95.0031489,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415116",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4815145,
      "lon": -95.0029827,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415118",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4815356,
      "lon": -95.0027956,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415119",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4815925,
      "lon": -95.0026752,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415120",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4816629,
      "lon": -95.002417,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415123",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4816685,
      "lon": -95.0021857,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415124",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4820613,
      "lon": -95.0009468,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415125",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4820138,
      "lon": -95.0012218,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1290415126",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4818908,
      "lon": -95.0014058,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1311293360",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5766556,
      "lon": -94.7821872,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/1311293361",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5765889,
      "lon": -94.7819286,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398601",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6009834,
      "lon": -94.8146746,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398603",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6005202,
      "lon": -94.8137983,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398604",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6004819,
      "lon": -94.8165534,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398605",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6010081,
      "lon": -94.8154014,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398608",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6000852,
      "lon": -94.8132362,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398609",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6007045,
      "lon": -94.8165714,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398610",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6002831,
      "lon": -94.813449,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398612",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6007136,
      "lon": -94.8141044,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398614",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6009859,
      "lon": -94.815891,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398732",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5986856,
      "lon": -94.8121219,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398733",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5994131,
      "lon": -94.8126283,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136398735",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5995828,
      "lon": -94.8127523,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473446",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6072559,
      "lon": -94.7855009,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473447",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6079622,
      "lon": -94.7872832,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473448",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6073883,
      "lon": -94.785713,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473449",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6080625,
      "lon": -94.7875962,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473450",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6074982,
      "lon": -94.785962,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473451",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6080985,
      "lon": -94.78787,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473452",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6075997,
      "lon": -94.7862759,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473453",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6081396,
      "lon": -94.7881422,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473454",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6078202,
      "lon": -94.7868844,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473455",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6068195,
      "lon": -94.7846947,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473457",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6081846,
      "lon": -94.7884769,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473458",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6069242,
      "lon": -94.7849748,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136473459",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6082308,
      "lon": -94.7888156,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495671",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6538586,
      "lon": -94.7585084,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495672",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.655991,
      "lon": -94.7639336,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495674",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6550303,
      "lon": -94.7641766,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495675",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6573393,
      "lon": -94.7637037,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495677",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6535255,
      "lon": -94.7582066,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495678",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6532994,
      "lon": -94.7580411,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495679",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6529442,
      "lon": -94.7577972,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495681",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.654275,
      "lon": -94.76429,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495682",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.655755,
      "lon": -94.764027,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495683",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6530747,
      "lon": -94.7579001,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495685",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6570405,
      "lon": -94.7637219,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495686",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6573335,
      "lon": -94.7603537,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495687",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6546692,
      "lon": -94.7642348,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495689",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6545087,
      "lon": -94.7642818,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495690",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6563668,
      "lon": -94.7631988,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495691",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6568594,
      "lon": -94.7636501,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495693",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6536862,
      "lon": -94.7583838,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495694",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6563477,
      "lon": -94.7637214,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495695",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6553838,
      "lon": -94.7641181,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495696",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6588357,
      "lon": -94.7610724,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495698",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6544064,
      "lon": -94.7584436,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/136495699",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.6548986,
      "lon": -94.7589373,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485566",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4986095,
      "lon": -95.0491757,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485567",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4989974,
      "lon": -95.050121,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485571",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4982534,
      "lon": -95.0469356,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485572",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4994268,
      "lon": -95.050567,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485573",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.499687,
      "lon": -95.0507075,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485574",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5018456,
      "lon": -95.0432307,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485578",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5014136,
      "lon": -95.0432696,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485579",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4983654,
      "lon": -95.0479449,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485580",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4982367,
      "lon": -95.0472593,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485584",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4984154,
      "lon": -95.0482265,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485585",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4983213,
      "lon": -95.0477047,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485586",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4988482,
      "lon": -95.0497625,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485588",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4984643,
      "lon": -95.0485049,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485589",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4985024,
      "lon": -95.0487001,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485590",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5016342,
      "lon": -95.043244,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485591",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5011887,
      "lon": -95.0432996,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485592",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4985533,
      "lon": -95.0489682,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485593",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4988051,
      "lon": -95.0488381,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/137485711",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5015181,
      "lon": -95.043222,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Fishing candidate way/139671102",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5765635,
      "lon": -94.8895251,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (unknown). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Pensacola Dam",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4719711,
      "lon": -95.033562,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Pryor Creek Site 29 Dam",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.5334228,
      "lon": -95.3252495,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Spavinaw Dam",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.3824913,
      "lon": -95.0482755,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Whitewater Creek Site 2 Dam",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4867442,
      "lon": -94.7302271,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    },
    {
      "title": "Whitewater Creek Site 3 Dam",
      "lakeId": "grand-lake-of-the-cherokees",
      "lat": 36.4817445,
      "lon": -94.7435609,
      "confidence": "low",
      "summary": "Auto-ingested research candidate from OpenStreetMap (waterway=dam). Validate with tournament or agency sources before map activation.",
      "sources": [
        {
          "label": "OpenStreetMap Overpass candidate",
          "url": "https://wiki.openstreetmap.org/wiki/Overpass_API",
          "sourceType": "community"
        }
      ]
    }
  ]
}
