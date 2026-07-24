export type GeneratedLakeAccessPoint = {
  name: string
  type: 'marina' | 'ramp' | 'resort'
  lat: number
  lon: number
  note: string
}

export type GeneratedLakeAccessDataset = Record<string, GeneratedLakeAccessPoint[]>

export const generatedLakeAccessMetadata = {
  "generatedAtIso": "2026-07-21T19:41:04.743Z",
  "source": "OpenStreetMap Overpass API",
  "queryTags": [
    "leisure=slipway",
    "man_made=slipway",
    "waterway=access_point",
    "leisure=marina",
    "leisure=resort",
    "tourism=resort"
  ],
  "lakeEndpoints": {
    "lake-of-the-ozarks": "https://overpass.kumi.systems/api/interpreter",
    "grand-lake-of-the-cherokees": "https://overpass.kumi.systems/api/interpreter"
  }
} as const

export const generatedLakeAccessByLakeId: GeneratedLakeAccessDataset = {
  "lake-of-the-ozarks": [
    {
      "name": "Bridgeport Boat & Jet Ski Rental",
      "type": "marina",
      "lat": 38.1325895,
      "lon": -92.6456104,
      "note": "Auto-ingested from OpenStreetMap (leisure=marina)."
    },
    {
      "name": "Grand Glaize Marina",
      "type": "marina",
      "lat": 38.1152519,
      "lon": -92.6685557,
      "note": "Auto-ingested from OpenStreetMap (leisure=marina)."
    },
    {
      "name": "LakePort Marina",
      "type": "marina",
      "lat": 38.1355755,
      "lon": -92.6470307,
      "note": "Auto-ingested from OpenStreetMap (leisure=marina)."
    },
    {
      "name": "Lodge of the Four Seasons Marina",
      "type": "marina",
      "lat": 38.1872268,
      "lon": -92.689748,
      "note": "Auto-ingested from OpenStreetMap (leisure=marina)."
    },
    {
      "name": "Port of Indecision Marina",
      "type": "marina",
      "lat": 38.1270978,
      "lon": -92.7173035,
      "note": "Auto-ingested from OpenStreetMap (leisure=marina)."
    },
    {
      "name": "Public Beach #1 Marina",
      "type": "marina",
      "lat": 38.074083,
      "lon": -92.5764296,
      "note": "Auto-ingested from OpenStreetMap (leisure=marina)."
    },
    {
      "name": "Redhead Yacht Club",
      "type": "marina",
      "lat": 38.1407072,
      "lon": -92.6965577,
      "note": "Auto-ingested from OpenStreetMap (leisure=marina)."
    },
    {
      "name": "Toad Cove Marina",
      "type": "marina",
      "lat": 38.2059131,
      "lon": -92.7498006,
      "note": "Auto-ingested from OpenStreetMap (leisure=marina)."
    },
    {
      "name": "Boat ramp node/10651073810",
      "type": "ramp",
      "lat": 38.230358,
      "lon": -92.9332406,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/10653531894",
      "type": "ramp",
      "lat": 38.2339865,
      "lon": -92.9355629,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/12586166486",
      "type": "ramp",
      "lat": 38.0739262,
      "lon": -92.5762137,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1324504540",
      "type": "ramp",
      "lat": 38.0324197,
      "lon": -92.8360839,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13785523048",
      "type": "ramp",
      "lat": 38.2294637,
      "lon": -92.7594905,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13785628208",
      "type": "ramp",
      "lat": 38.242931,
      "lon": -92.7630623,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13803265691",
      "type": "ramp",
      "lat": 38.2844997,
      "lon": -92.78914,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13803265735",
      "type": "ramp",
      "lat": 38.2844096,
      "lon": -92.7871668,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13803266189",
      "type": "ramp",
      "lat": 38.2839365,
      "lon": -92.7853518,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13803582274",
      "type": "ramp",
      "lat": 38.2921922,
      "lon": -92.7806502,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13804133781",
      "type": "ramp",
      "lat": 38.2702104,
      "lon": -92.7656829,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13804133912",
      "type": "ramp",
      "lat": 38.2708904,
      "lon": -92.7693905,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13804392959",
      "type": "ramp",
      "lat": 38.281601,
      "lon": -92.7782395,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13804392983",
      "type": "ramp",
      "lat": 38.2814574,
      "lon": -92.7772196,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653219",
      "type": "ramp",
      "lat": 38.2470033,
      "lon": -92.7499746,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653235",
      "type": "ramp",
      "lat": 38.2462331,
      "lon": -92.7701765,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653249",
      "type": "ramp",
      "lat": 38.2505608,
      "lon": -92.7597402,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653255",
      "type": "ramp",
      "lat": 38.24296,
      "lon": -92.7623636,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653259",
      "type": "ramp",
      "lat": 38.2467333,
      "lon": -92.755871,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653264",
      "type": "ramp",
      "lat": 38.2278952,
      "lon": -92.7595753,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653271",
      "type": "ramp",
      "lat": 38.2466376,
      "lon": -92.7762739,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653284",
      "type": "ramp",
      "lat": 38.2443631,
      "lon": -92.777267,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653385",
      "type": "ramp",
      "lat": 38.2460544,
      "lon": -92.782617,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653430",
      "type": "ramp",
      "lat": 38.2470071,
      "lon": -92.7788305,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653575",
      "type": "ramp",
      "lat": 38.2428731,
      "lon": -92.7938809,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13849653583",
      "type": "ramp",
      "lat": 38.243262,
      "lon": -92.7926135,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13850124340",
      "type": "ramp",
      "lat": 38.2535662,
      "lon": -92.7701867,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13850124455",
      "type": "ramp",
      "lat": 38.2591922,
      "lon": -92.7684941,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13850371963",
      "type": "ramp",
      "lat": 38.2610572,
      "lon": -92.7651307,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13850482194",
      "type": "ramp",
      "lat": 38.2716121,
      "lon": -92.7911417,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13850606243",
      "type": "ramp",
      "lat": 38.3235067,
      "lon": -92.7990645,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13850606245",
      "type": "ramp",
      "lat": 38.3252323,
      "lon": -92.7963922,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13850699895",
      "type": "ramp",
      "lat": 38.2313032,
      "lon": -92.732622,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13853593302",
      "type": "ramp",
      "lat": 38.2369082,
      "lon": -92.7124313,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13853593703",
      "type": "ramp",
      "lat": 38.2342236,
      "lon": -92.7139874,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13854333198",
      "type": "ramp",
      "lat": 38.2376642,
      "lon": -92.6876809,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/13854445454",
      "type": "ramp",
      "lat": 38.2458834,
      "lon": -92.6857335,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/189383072",
      "type": "ramp",
      "lat": 38.1738439,
      "lon": -92.6896521,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/189385394",
      "type": "ramp",
      "lat": 38.1867765,
      "lon": -92.6915618,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/189451826",
      "type": "ramp",
      "lat": 38.0084852,
      "lon": -92.7928114,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/191850206",
      "type": "ramp",
      "lat": 38.2004842,
      "lon": -92.9897773,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/191891513",
      "type": "ramp",
      "lat": 38.2447011,
      "lon": -92.7651772,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/2043569173",
      "type": "ramp",
      "lat": 38.1997958,
      "lon": -92.6190477,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/3311072298",
      "type": "ramp",
      "lat": 38.1922332,
      "lon": -93.0092784,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/3961958868",
      "type": "ramp",
      "lat": 38.1731536,
      "lon": -92.7332525,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway). Fee: no. Access: yes."
    },
    {
      "name": "Boat ramp node/479284482",
      "type": "ramp",
      "lat": 38.1739061,
      "lon": -92.903852,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/7057458221",
      "type": "ramp",
      "lat": 38.1359123,
      "lon": -92.6332641,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/7065946878",
      "type": "ramp",
      "lat": 38.2771107,
      "lon": -92.387332,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/7065949801",
      "type": "ramp",
      "lat": 38.2321336,
      "lon": -92.45877,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/7065949810",
      "type": "ramp",
      "lat": 38.1940479,
      "lon": -92.5156167,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/7182771958",
      "type": "ramp",
      "lat": 38.1213577,
      "lon": -92.7816723,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/7194708246",
      "type": "ramp",
      "lat": 38.1729461,
      "lon": -92.8124236,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/7885335160",
      "type": "ramp",
      "lat": 38.1906854,
      "lon": -92.6026036,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8063143509",
      "type": "ramp",
      "lat": 38.1892702,
      "lon": -92.6885042,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8435185446",
      "type": "ramp",
      "lat": 38.2053906,
      "lon": -92.7449883,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8435451180",
      "type": "ramp",
      "lat": 38.1774093,
      "lon": -92.6243646,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8441329537",
      "type": "ramp",
      "lat": 38.1954495,
      "lon": -92.7390236,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8508257498",
      "type": "ramp",
      "lat": 38.2222336,
      "lon": -92.689776,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8521736773",
      "type": "ramp",
      "lat": 38.1692129,
      "lon": -92.6801419,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8637064438",
      "type": "ramp",
      "lat": 38.2279961,
      "lon": -92.9521399,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8914810029",
      "type": "ramp",
      "lat": 38.1544909,
      "lon": -92.648055,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/8952486963",
      "type": "ramp",
      "lat": 38.2685173,
      "lon": -93.0549694,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/9421736658",
      "type": "ramp",
      "lat": 38.1728264,
      "lon": -92.9772693,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1359451820",
      "type": "ramp",
      "lat": 38.1188913,
      "lon": -92.6639095,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1359451852",
      "type": "ramp",
      "lat": 38.1158087,
      "lon": -92.6693973,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1359713054",
      "type": "ramp",
      "lat": 38.0739091,
      "lon": -92.5761446,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1368444934",
      "type": "ramp",
      "lat": 38.2534055,
      "lon": -92.7369104,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1368447871",
      "type": "ramp",
      "lat": 38.3096716,
      "lon": -92.8189488,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1368459458",
      "type": "ramp",
      "lat": 38.2423978,
      "lon": -93.0101912,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1409280799",
      "type": "ramp",
      "lat": 38.1303199,
      "lon": -92.7149884,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1409280800",
      "type": "ramp",
      "lat": 38.127695,
      "lon": -92.7102479,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/1476253252",
      "type": "ramp",
      "lat": 38.193186,
      "lon": -92.6501247,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway). Access: private."
    },
    {
      "name": "Boat ramp way/1480337201",
      "type": "ramp",
      "lat": 38.2000905,
      "lon": -92.6363488,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway). Access: private."
    },
    {
      "name": "Brown Bend Access",
      "type": "ramp",
      "lat": 38.2131115,
      "lon": -93.0276767,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Coffman Beach Access Boat Ramp",
      "type": "ramp",
      "lat": 38.2533392,
      "lon": -92.7371071,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway). Operator: Missouri Department of Conservation. Access: yes."
    },
    {
      "name": "Grand Glaize Boat Ramp",
      "type": "ramp",
      "lat": 38.1156951,
      "lon": -92.6694398,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway). Operator: Missouri State Parks. Access: yes."
    },
    {
      "name": "Gravois Mills Access Boat Ramp",
      "type": "ramp",
      "lat": 38.3097571,
      "lon": -92.8189221,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway). Operator: Missouri Department of Conservation. Access: yes."
    },
    {
      "name": "Pa He Tsi Boat Ramp",
      "type": "ramp",
      "lat": 38.1187415,
      "lon": -92.6639441,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway). Operator: Missouri State Parks. Fee: yes. Access: yes."
    },
    {
      "name": "Wigwam School Access",
      "type": "ramp",
      "lat": 38.2423983,
      "lon": -93.0102859,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway). Access: yes."
    },
    {
      "name": "Cross Pointe",
      "type": "resort",
      "lat": 38.2273982,
      "lon": -92.7294309,
      "note": "Auto-ingested from OpenStreetMap (leisure=resort). Operator: Cross Pointe."
    }
  ],
  "grand-lake-of-the-cherokees": [
    {
      "name": "Boat ramp node/147002122",
      "type": "ramp",
      "lat": 36.43852,
      "lon": -95.184741,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1494062851",
      "type": "ramp",
      "lat": 36.4773168,
      "lon": -95.0257775,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1495599317",
      "type": "ramp",
      "lat": 36.512228,
      "lon": -94.9858516,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1496155704",
      "type": "ramp",
      "lat": 36.5487427,
      "lon": -94.9745564,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1496156226",
      "type": "ramp",
      "lat": 36.5562137,
      "lon": -94.9855176,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497224083",
      "type": "ramp",
      "lat": 36.622283,
      "lon": -94.8084789,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243032",
      "type": "ramp",
      "lat": 36.6199648,
      "lon": -94.806872,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243038",
      "type": "ramp",
      "lat": 36.6212359,
      "lon": -94.8077263,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243045",
      "type": "ramp",
      "lat": 36.6214046,
      "lon": -94.8079156,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243051",
      "type": "ramp",
      "lat": 36.6225246,
      "lon": -94.8085121,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243057",
      "type": "ramp",
      "lat": 36.6231241,
      "lon": -94.8087677,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243062",
      "type": "ramp",
      "lat": 36.62478,
      "lon": -94.809301,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243064",
      "type": "ramp",
      "lat": 36.6271543,
      "lon": -94.8094526,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243073",
      "type": "ramp",
      "lat": 36.6276349,
      "lon": -94.8095796,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243075",
      "type": "ramp",
      "lat": 36.6324344,
      "lon": -94.8135578,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497243078",
      "type": "ramp",
      "lat": 36.635574,
      "lon": -94.8111733,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339142",
      "type": "ramp",
      "lat": 36.6052478,
      "lon": -94.7828637,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339148",
      "type": "ramp",
      "lat": 36.6054078,
      "lon": -94.7831846,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339284",
      "type": "ramp",
      "lat": 36.6128532,
      "lon": -94.7998912,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339372",
      "type": "ramp",
      "lat": 36.615329,
      "lon": -94.8030778,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339396",
      "type": "ramp",
      "lat": 36.6159299,
      "lon": -94.8037997,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339445",
      "type": "ramp",
      "lat": 36.6168157,
      "lon": -94.8048424,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339519",
      "type": "ramp",
      "lat": 36.6176713,
      "lon": -94.7885138,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339594",
      "type": "ramp",
      "lat": 36.6185208,
      "lon": -94.8054331,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339595",
      "type": "ramp",
      "lat": 36.6191665,
      "lon": -94.805805,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339596",
      "type": "ramp",
      "lat": 36.6254001,
      "lon": -94.7986211,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339712",
      "type": "ramp",
      "lat": 36.6321601,
      "lon": -94.7837667,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339714",
      "type": "ramp",
      "lat": 36.6325203,
      "lon": -94.7933152,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339715",
      "type": "ramp",
      "lat": 36.6325204,
      "lon": -94.7924367,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339716",
      "type": "ramp",
      "lat": 36.6325244,
      "lon": -94.7934905,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339717",
      "type": "ramp",
      "lat": 36.6325272,
      "lon": -94.7930247,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339718",
      "type": "ramp",
      "lat": 36.632552,
      "lon": -94.7936899,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339719",
      "type": "ramp",
      "lat": 36.6325823,
      "lon": -94.7938463,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339720",
      "type": "ramp",
      "lat": 36.632592,
      "lon": -94.7943189,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339723",
      "type": "ramp",
      "lat": 36.6438892,
      "lon": -94.7655183,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339724",
      "type": "ramp",
      "lat": 36.6511393,
      "lon": -94.7633958,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497339725",
      "type": "ramp",
      "lat": 36.6541107,
      "lon": -94.7334065,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497347771",
      "type": "ramp",
      "lat": 36.5494056,
      "lon": -94.8092983,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497347897",
      "type": "ramp",
      "lat": 36.5506672,
      "lon": -94.8153602,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497358969",
      "type": "ramp",
      "lat": 36.5574392,
      "lon": -94.808828,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497359020",
      "type": "ramp",
      "lat": 36.5584231,
      "lon": -94.8020031,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1497359161",
      "type": "ramp",
      "lat": 36.5597567,
      "lon": -94.8020889,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498065822",
      "type": "ramp",
      "lat": 36.5782867,
      "lon": -94.783441,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498065856",
      "type": "ramp",
      "lat": 36.5785352,
      "lon": -94.7865392,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498065909",
      "type": "ramp",
      "lat": 36.5788929,
      "lon": -94.7822642,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498065943",
      "type": "ramp",
      "lat": 36.5790406,
      "lon": -94.7818359,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498077325",
      "type": "ramp",
      "lat": 36.5565977,
      "lon": -94.7639403,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498077341",
      "type": "ramp",
      "lat": 36.5566616,
      "lon": -94.7650722,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498099032",
      "type": "ramp",
      "lat": 36.5754882,
      "lon": -94.9190857,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498099054",
      "type": "ramp",
      "lat": 36.576677,
      "lon": -94.9165038,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498099266",
      "type": "ramp",
      "lat": 36.5827752,
      "lon": -94.918137,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498123810",
      "type": "ramp",
      "lat": 36.6323114,
      "lon": -94.9098561,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498144925",
      "type": "ramp",
      "lat": 36.6593208,
      "lon": -94.8961293,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498145060",
      "type": "ramp",
      "lat": 36.6614358,
      "lon": -94.8983345,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498211872",
      "type": "ramp",
      "lat": 36.6399469,
      "lon": -94.9230331,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498213356",
      "type": "ramp",
      "lat": 36.6517901,
      "lon": -94.9069954,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498213429",
      "type": "ramp",
      "lat": 36.6526302,
      "lon": -94.9064037,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498213439",
      "type": "ramp",
      "lat": 36.6529404,
      "lon": -94.9062548,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498321100",
      "type": "ramp",
      "lat": 36.6024723,
      "lon": -94.9180265,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498321942",
      "type": "ramp",
      "lat": 36.6131845,
      "lon": -94.9156325,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498322410",
      "type": "ramp",
      "lat": 36.6155724,
      "lon": -94.9126119,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498322792",
      "type": "ramp",
      "lat": 36.6195018,
      "lon": -94.9123327,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/1498322903",
      "type": "ramp",
      "lat": 36.6203051,
      "lon": -94.9121866,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp node/6475719805",
      "type": "ramp",
      "lat": 36.4051604,
      "lon": -95.1425942,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Boat ramp way/822004789",
      "type": "ramp",
      "lat": 36.6450172,
      "lon": -94.7086637,
      "note": "Auto-ingested from OpenStreetMap (leisure=slipway)."
    },
    {
      "name": "Regatta on Grand",
      "type": "resort",
      "lat": 36.6347357,
      "lon": -94.8143515,
      "note": "Auto-ingested from OpenStreetMap (leisure=resort)."
    }
  ]
}
