export type ArmOverlayFeature = {
  type: 'Feature'
  properties: {
    name: string
    arm_id: string
    color: string
    opacity: number
    boundary_type: 'approximate_cartographic'
  }
  geometry: {
    type: 'Polygon'
    coordinates: number[][][]
  }
}

export type ArmOverlayFeatureCollection = {
  type: 'FeatureCollection'
  name: string
  properties: {
    description: string
  }
  features: ArmOverlayFeature[]
}

export const lakeOfTheOzarksMajorArmsOverlay: ArmOverlayFeatureCollection = {
  type: 'FeatureCollection',
  name: 'lake_of_the_ozarks_major_arms_approximate',
  properties: {
    description: 'Approximate cartographic polygons for the five commonly mapped major arms of Lake of the Ozarks. Visual overlay only, not authoritative GIS boundaries.',
  },
  features: [
    {
      type: 'Feature',
      properties: {
        name: 'Osage Arm',
        arm_id: 'osage',
        color: '#4CAF50',
        opacity: 0.28,
        boundary_type: 'approximate_cartographic',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-92.97, 38.65],
          [-92.85, 38.56],
          [-92.76, 38.47],
          [-92.7, 38.39],
          [-92.66, 38.3],
          [-92.62, 38.22],
          [-92.6, 38.16],
          [-92.61, 38.1],
          [-92.66, 38.07],
          [-92.73, 38.09],
          [-92.79, 38.14],
          [-92.82, 38.21],
          [-92.85, 38.29],
          [-92.89, 38.37],
          [-92.93, 38.45],
          [-93.0, 38.52],
          [-93.06, 38.59],
          [-92.97, 38.65],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        name: 'Gravois Arm',
        arm_id: 'gravois',
        color: '#2196F3',
        opacity: 0.28,
        boundary_type: 'approximate_cartographic',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-92.69, 38.3],
          [-92.68, 38.35],
          [-92.7, 38.4],
          [-92.74, 38.45],
          [-92.79, 38.5],
          [-92.85, 38.54],
          [-92.91, 38.57],
          [-92.97, 38.59],
          [-93.02, 38.57],
          [-92.98, 38.53],
          [-92.92, 38.5],
          [-92.87, 38.46],
          [-92.82, 38.42],
          [-92.78, 38.37],
          [-92.75, 38.32],
          [-92.69, 38.3],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        name: 'Grand Glaize Arm',
        arm_id: 'grand_glaize',
        color: '#FFC107',
        opacity: 0.28,
        boundary_type: 'approximate_cartographic',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-92.6, 38.16],
          [-92.55, 38.13],
          [-92.52, 38.09],
          [-92.5, 38.04],
          [-92.49, 37.99],
          [-92.5, 37.95],
          [-92.54, 37.92],
          [-92.59, 37.9],
          [-92.63, 37.92],
          [-92.65, 37.96],
          [-92.65, 38.01],
          [-92.64, 38.06],
          [-92.63, 38.11],
          [-92.6, 38.16],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        name: 'Big Niangua Arm',
        arm_id: 'big_niangua',
        color: '#F44336',
        opacity: 0.28,
        boundary_type: 'approximate_cartographic',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-92.73, 38.09],
          [-92.78, 38.06],
          [-92.83, 38.02],
          [-92.88, 37.98],
          [-92.93, 37.94],
          [-92.98, 37.9],
          [-93.02, 37.85],
          [-93.04, 37.8],
          [-93.02, 37.76],
          [-92.97, 37.75],
          [-92.92, 37.78],
          [-92.88, 37.82],
          [-92.83, 37.86],
          [-92.79, 37.9],
          [-92.75, 37.95],
          [-92.72, 38.0],
          [-92.7, 38.05],
          [-92.73, 38.09],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        name: 'Little Niangua Arm',
        arm_id: 'little_niangua',
        color: '#9C27B0',
        opacity: 0.28,
        boundary_type: 'approximate_cartographic',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-92.79, 38.14],
          [-92.84, 38.12],
          [-92.88, 38.09],
          [-92.91, 38.05],
          [-92.93, 38.0],
          [-92.94, 37.95],
          [-92.93, 37.9],
          [-92.9, 37.86],
          [-92.87, 37.83],
          [-92.83, 37.84],
          [-92.81, 37.88],
          [-92.81, 37.93],
          [-92.8, 37.98],
          [-92.79, 38.03],
          [-92.78, 38.08],
          [-92.79, 38.14],
        ]],
      },
    },
  ],
}
