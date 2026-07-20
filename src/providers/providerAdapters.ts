export type AccessBBox = [south: number, west: number, north: number, east: number]

export type AccessPoiElement = {
  id: number
  type: string
  lat?: number
  lon?: number
  center?: {
    lat?: number
    lon?: number
  }
  tags?: Record<string, string>
}

export type WaterOpsSeriesPoint = {
  value: string
  dateTime: string
}

export type WaterOpsSeries = {
  code: '00060' | '00065'
  values: WaterOpsSeriesPoint[]
}

export type WeatherSnapshot = {
  tempC: number | null
  windKmh: number | null
  precipitationMm: number | null
  weatherCode: number | null
}

export interface WeatherProviderAdapter {
  getCurrentWeather(lat: number, lon: number, signal: AbortSignal): Promise<WeatherSnapshot>
}

export interface WaterOpsProviderAdapter {
  getSeries(siteId: string, signal: AbortSignal): Promise<WaterOpsSeries[]>
}

export interface AccessPoiProviderAdapter {
  getPoisForBbox(bbox: AccessBBox, signal: AbortSignal): Promise<AccessPoiElement[]>
}

export interface ContourProviderAdapter {
  loadGeoJson(url: string, signal: AbortSignal): Promise<unknown>
}

export interface DepthProviderAdapter {
  sampleDepthMeters(lat: number, lon: number, zoom: number, signal: AbortSignal): Promise<number | null>
}

export type ProviderAdapters = {
  weather: WeatherProviderAdapter
  waterOps: WaterOpsProviderAdapter
  accessPoi: AccessPoiProviderAdapter
  contour: ContourProviderAdapter
  depth: DepthProviderAdapter
}

function buildAccessQueryForBBox([south, west, north, east]: AccessBBox): string {
  const bbox = `${south},${west},${north},${east}`
  return `
    [out:json][timeout:25];
    (
      nwr["tourism"="resort"](${bbox});
      nwr["leisure"="marina"](${bbox});
      nwr["leisure"="slipway"](${bbox});
      nwr["man_made"="slipway"](${bbox});
    );
    out center tags;
  `
}

function extractWaterOpsSeries(payload: any): WaterOpsSeries[] {
  const series = payload?.value?.timeSeries
  if (!Array.isArray(series)) {
    throw new Error('Unexpected USGS payload')
  }

  const result: WaterOpsSeries[] = []
  for (const entry of series) {
    const code = entry?.variable?.variableCode?.[0]?.value
    if (code !== '00060' && code !== '00065') {
      continue
    }

    const values = entry?.values?.[0]?.value
    if (!Array.isArray(values)) {
      continue
    }

    result.push({ code, values })
  }

  return result
}

export function createProviderAdapters(options?: { accessEndpoints?: string[] }): ProviderAdapters {
  const accessEndpoints = options?.accessEndpoints?.length
    ? options.accessEndpoints
    : [
      'https://overpass.kumi.systems/api/interpreter',
      'https://overpass-api.de/api/interpreter',
      'https://lz4.overpass-api.de/api/interpreter',
    ]

  return {
    weather: {
      async getCurrentWeather(lat, lon, signal) {
        const url = new URL('https://api.open-meteo.com/v1/forecast')
        url.searchParams.set('latitude', lat.toString())
        url.searchParams.set('longitude', lon.toString())
        url.searchParams.set('current', 'temperature_2m,wind_speed_10m,precipitation,weather_code')

        const response = await fetch(url.toString(), { signal })
        if (!response.ok) {
          throw new Error(`Weather request failed with ${response.status}`)
        }

        const data = await response.json()
        const current = data.current ?? {}
        return {
          tempC: typeof current.temperature_2m === 'number' ? current.temperature_2m : null,
          windKmh: typeof current.wind_speed_10m === 'number' ? current.wind_speed_10m : null,
          precipitationMm: typeof current.precipitation === 'number' ? current.precipitation : null,
          weatherCode: typeof current.weather_code === 'number' ? current.weather_code : null,
        }
      },
    },

    waterOps: {
      async getSeries(siteId, signal) {
        const url = new URL('https://waterservices.usgs.gov/nwis/iv/')
        url.searchParams.set('format', 'json')
        url.searchParams.set('sites', siteId)
        url.searchParams.set('parameterCd', '00060,00065')
        url.searchParams.set('period', 'P2D')

        const response = await fetch(url.toString(), { signal })
        if (!response.ok) {
          throw new Error(`Water request failed with ${response.status}`)
        }

        const payload = await response.json()
        return extractWaterOpsSeries(payload)
      },
    },

    accessPoi: {
      async getPoisForBbox(bbox, signal) {
        const queryBody = `data=${encodeURIComponent(buildAccessQueryForBBox(bbox))}`
        let lastStatus: number | null = null

        for (const endpoint of accessEndpoints) {
          try {
            const response = await fetch(endpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
              },
              body: queryBody,
              signal,
            })

            if (!response.ok) {
              lastStatus = response.status
              if (response.status === 429 || response.status === 502 || response.status === 504) {
                continue
              }
              continue
            }

            const payload = await response.json()
            return Array.isArray(payload?.elements) ? payload.elements : []
          } catch {
            lastStatus = null
            continue
          }
        }

        throw new Error(`Access request failed with ${lastStatus ?? 'unknown status'}`)
      },
    },

    contour: {
      async loadGeoJson(url, signal) {
        const response = await fetch(url, { signal })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        return response.json()
      },
    },

    depth: {
      async sampleDepthMeters(lat, lon, zoom, signal) {
        const delta = Math.max(0.002, 0.03 / Math.max(zoom, 3))
        const url = new URL('https://wms.gebco.net/2025/mapserv')
        url.searchParams.set('service', 'WMS')
        url.searchParams.set('version', '1.1.1')
        url.searchParams.set('request', 'GetFeatureInfo')
        url.searchParams.set('layers', 'gebco_2025_2')
        url.searchParams.set('query_layers', 'gebco_2025_2')
        url.searchParams.set('srs', 'EPSG:4326')
        url.searchParams.set('bbox', `${lon - delta},${lat - delta},${lon + delta},${lat + delta}`)
        url.searchParams.set('width', '61')
        url.searchParams.set('height', '61')
        url.searchParams.set('x', '30')
        url.searchParams.set('y', '30')
        url.searchParams.set('info_format', 'text/plain')

        const response = await fetch(url.toString(), { signal })
        if (!response.ok) {
          return null
        }

        const text = await response.text()
        const match = text.match(/value_list\s*=\s*'(-?\d+(?:\.\d+)?)'/)
        if (!match) {
          return null
        }

        return Number(match[1])
      },
    },
  }
}
