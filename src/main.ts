import './style.css'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { lakeProfiles, type LakeProfile } from './data/lakeProfiles'

type FishingSpot = {
  id: string
  lakeId: string
  name: string
  description: string
  accessType?: AccessPoiType
  lat: number
  lon: number
  createdAt: string
}

type SpotDraft = {
  lat: number
  lon: number
  suggestedName: string
  accessType?: AccessPoiType
  editingSpotId?: string
}

type WeatherData = {
  tempC: number | null
  windKmh: number | null
  precipitationMm: number | null
  weatherCode: number | null
}

type WaterOpsData = {
  gageHeightFt: number | null
  gageTrend24hFt: number | null
  streamflowCfs: number | null
  streamflowTrend24hCfs: number | null
  observedAtIso: string | null
}

type AccessPoiType = 'marina' | 'ramp' | 'resort'

type AccessPoi = {
  id: string
  name: string
  type: AccessPoiType
  lat: number
  lon: number
  details: string
}

const STORAGE_KEY = 'fishing-map-mvp-spots'
const DEPTH_SOURCE_ID = 'gebco-depth-source'
const DEPTH_LAYER_ID = 'gebco-depth-layer'
const DEPTH_LABELS_SOURCE_ID = 'depth-labels-source'
const DEPTH_LABELS_LAYER_ID = 'depth-labels-layer'
const BASEMAP_STREETS_SOURCE_ID = 'basemap-streets-source'
const BASEMAP_STREETS_LAYER_ID = 'basemap-streets-layer'
const BASEMAP_TOPO_SOURCE_ID = 'basemap-topo-source'
const BASEMAP_TOPO_LAYER_ID = 'basemap-topo-layer'
const BASEMAP_SAT_SOURCE_ID = 'basemap-satellite-source'
const BASEMAP_SAT_LAYER_ID = 'basemap-satellite-layer'
const BASEMAP_HISTORY_SOURCE_ID = 'basemap-history-source'
const BASEMAP_HISTORY_LAYER_ID = 'basemap-history-layer'
const BASEMAP_LABELS_SOURCE_ID = 'basemap-labels-source'
const BASEMAP_LABELS_LAYER_ID = 'basemap-labels-layer'
const CONTOUR_SOURCE_ID = 'inland-contour-source'
const CONTOUR_LAYER_ID = 'inland-contour-layer'
type BaseMapMode = 'streets' | 'topo' | 'satellite' | 'satellite-history'
const defaultCarouselPaneOrder = ['weather', 'water-ops', 'lake-profile', 'saved-spots'] as const
type CarouselPaneId = (typeof defaultCarouselPaneOrder)[number]

const lakeProfilesById = new Map(lakeProfiles.map((profile) => [profile.id, profile]))
let activeLake: LakeProfile = lakeProfiles[0]

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) {
  throw new Error('App root not found')
}

app.innerHTML = `
  <main class="app-shell">
    <header class="top-nav">
      <div class="brand-block">
        <p class="eyebrow">Lake Intelligence Prototype</p>
        <h1>TideTrail</h1>
      </div>
      <div class="top-nav-meta">
        <div id="lake-switcher" class="lake-switcher" role="group" aria-label="Select lake"></div>
        <span class="meta-pill meta-pill-live">Live map session</span>
      </div>
    </header>

    <section class="workspace">
      <section class="map-workspace" aria-label="Primary map workspace">
        <div class="map-command-bar">
          <div class="command-group">
            <span class="command-label">Center</span>
            <p id="center-readout">Lat ---, Lon ---</p>
          </div>
          <div class="command-group command-group-spot-jump">
            <label class="inline-select" for="saved-spot-select">
              <span class="command-label">Saved Spot</span>
              <select id="saved-spot-select">
                <option value="">Jump to spot...</option>
              </select>
            </label>
            <button id="go-to-saved-spot" type="button" class="secondary">Go</button>
          </div>
          <div class="command-group command-group-actions">
            <button id="refresh-weather" type="button" class="ghost">Refresh Data</button>
            <button id="toggle-controls" type="button" class="control-toggle" aria-expanded="false">Layers</button>
          </div>
        </div>

        <div class="map-stage">
          <div id="map" class="map" aria-label="Fishing map"></div>

          <div id="map-spot-editor" class="spot-editor map-spot-editor hidden" aria-live="polite">
            <p id="map-spot-editor-title" class="spot-editor-title">New spot</p>
            <p id="map-spot-editor-meta" class="hint">Choose a name and description before saving.</p>
            <label class="stack-control" for="map-spot-name">
              Spot name
              <input id="map-spot-name" type="text" maxlength="80" />
            </label>
            <label class="stack-control" for="map-spot-description">
              Description
              <textarea id="map-spot-description" rows="3" maxlength="240" placeholder="Why this spot is worth saving"></textarea>
            </label>
            <div class="spot-editor-actions">
              <button id="save-map-spot" type="button">Save spot</button>
              <button id="cancel-map-spot" type="button" class="secondary">Cancel</button>
            </div>
          </div>

          <aside id="overlay-controls" class="map-overlay-controls collapsed" aria-label="Map controls">
            <div class="control-head">
              <h2>Map Layers</h2>
              <p class="hint">Toggle map and data overlays.</p>
            </div>

            <h3 class="control-section-title">Base</h3>
            <label class="stack-control" for="basemap-select">
              Basemap
              <select id="basemap-select">
                <option value="streets">Street (OSM)</option>
                <option value="topo">Topographic</option>
                <option value="satellite" selected>Satellite + boundaries</option>
                <option value="satellite-history">Satellite history (NASA GIBS)</option>
              </select>
            </label>
            <p id="basemap-status" class="hint">Satellite imagery active with boundaries/labels.</p>

            <label class="stack-control" for="imagery-date">
              Imagery date (history mode)
              <input id="imagery-date" type="date" />
            </label>
            <p id="imagery-status" class="hint">Set a date and switch to Satellite history for timestamped imagery.</p>

            <div class="divider"></div>

            <h3 class="control-section-title">Depth</h3>
            <label class="row-control" for="depth-toggle">
              <input id="depth-toggle" type="checkbox" />
              Enable depth overlay
            </label>
            <label class="stack-control" for="depth-opacity">
              Depth opacity
              <input id="depth-opacity" type="range" min="0" max="1" step="0.05" value="0.55" />
            </label>
            <label class="row-control" for="depth-labels-toggle">
              <input id="depth-labels-toggle" type="checkbox" />
              Show sampled depth labels (ft)
            </label>
            <p id="depth-status" class="hint">Depth overlay is off by default. Source: GEBCO 2025 WMS.</p>

            <div class="divider"></div>

            <h3 class="control-section-title">Contours</h3>
            <label class="row-control" for="contour-toggle">
              <input id="contour-toggle" type="checkbox" />
              Enable inland contour overlay
            </label>
            <p id="contour-status" class="hint">Load authoritative inland contour GeoJSON (LineString/MultiLineString).</p>

            <details class="advanced-controls">
              <summary>Advanced Data Source</summary>
              <label class="stack-control" for="contour-url">
                Contour GeoJSON URL
                <input id="contour-url" type="url" placeholder="https://.../lake-contours.geojson" />
              </label>
              <button id="load-contours" type="button" class="secondary">Load contours</button>
            </details>

            <div class="divider"></div>

            <h3 class="control-section-title">Access</h3>
            <label class="row-control" for="access-toggle">
              <input id="access-toggle" type="checkbox" />
              Show marinas, ramps, and resorts
            </label>
            <p id="access-status" class="hint">Uses OpenStreetMap POIs for nearby access points and stays.</p>
          </aside>
        </div>
      </section>

      <aside class="intel-panel" aria-label="Lake intelligence and status panel">
        <section class="card card-intel-carousel" aria-label="Intelligence carousel">
          <div class="carousel-head">
            <div>
              <p class="carousel-eyebrow">Trip intelligence</p>
              <h2 id="carousel-title">Weather</h2>
            </div>
            <div class="carousel-nav" aria-label="Intelligence carousel controls">
              <button id="carousel-prev" type="button" class="ghost" aria-label="Previous intelligence section">Prev</button>
              <button id="carousel-next" type="button" class="ghost" aria-label="Next intelligence section">Next</button>
            </div>
          </div>
          <div class="carousel-viewport">
            <section class="carousel-pane is-active" data-carousel-pane="weather" role="tabpanel" aria-labelledby="carousel-title">
              <div id="weather" class="weather"></div>
            </section>

            <section class="carousel-pane" data-carousel-pane="water-ops" role="tabpanel" hidden aria-labelledby="carousel-title">
              <p class="hint">USGS gage reference near Bagnell. This is a measurement reference, not a direct "feet up/down from full pool" value.</p>
              <div id="water-ops" class="water-ops"></div>
            </section>

            <section class="carousel-pane" data-carousel-pane="lake-profile" role="tabpanel" hidden aria-labelledby="carousel-title">
              <div id="lake-profile" class="lake-profile"></div>
            </section>

            <section class="carousel-pane" data-carousel-pane="saved-spots" role="tabpanel" hidden aria-labelledby="carousel-title">
              <div id="spot-editor" class="spot-editor hidden" aria-live="polite">
                <p id="spot-editor-title" class="spot-editor-title">New spot</p>
                <p id="spot-editor-meta" class="hint">Choose a name and description before saving.</p>
                <label class="stack-control" for="spot-name">
                  Spot name
                  <input id="spot-name" type="text" maxlength="80" />
                </label>
                <label class="stack-control" for="spot-description">
                  Description
                  <textarea id="spot-description" rows="3" maxlength="240" placeholder="Why this spot is worth saving"></textarea>
                </label>
                <div class="spot-editor-actions">
                  <button id="save-spot" type="button">Save spot</button>
                  <button id="cancel-spot" type="button" class="secondary">Cancel</button>
                </div>
              </div>
              <ul id="spot-list" class="spot-list"></ul>
            </section>
          </div>
        </section>

        <section class="card card-links">
          <h2>Data Sources</h2>
          <p class="hint">Provider docs and verification references.</p>
          <ul class="links">
            <li><a href="https://waterservices.usgs.gov/rest/IV-Service.html" target="_blank" rel="noreferrer">USGS Instantaneous Values API</a></li>
            <li><a href="https://www.energy.gov/swpa/southwestern-power-administration" target="_blank" rel="noreferrer">SWPA generation schedule context</a></li>
            <li><a href="https://www.gebco.net/data-products/gebco-web-services/web-map-service" target="_blank" rel="noreferrer">GEBCO WMS docs</a></li>
            <li><a href="https://www.ncei.noaa.gov/products/bathymetry" target="_blank" rel="noreferrer">NOAA Bathymetry portal</a></li>
            <li><a href="https://livingatlas.arcgis.com/wayback/" target="_blank" rel="noreferrer">ArcGIS World Imagery Wayback</a></li>
            <li><a href="https://gibs.earthdata.nasa.gov/" target="_blank" rel="noreferrer">NASA GIBS (dated imagery)</a></li>
          </ul>
        </section>
      </aside>
    </section>
  </main>
`

const centerReadout = document.querySelector<HTMLParagraphElement>('#center-readout')
const weatherEl = document.querySelector<HTMLDivElement>('#weather')
const waterOpsEl = document.querySelector<HTMLDivElement>('#water-ops')
const lakeProfileEl = document.querySelector<HTMLDivElement>('#lake-profile')
const mapSpotEditorEl = document.querySelector<HTMLDivElement>('#map-spot-editor')
const mapSpotEditorTitleEl = document.querySelector<HTMLParagraphElement>('#map-spot-editor-title')
const mapSpotEditorMetaEl = document.querySelector<HTMLParagraphElement>('#map-spot-editor-meta')
const mapSpotNameEl = document.querySelector<HTMLInputElement>('#map-spot-name')
const mapSpotDescriptionEl = document.querySelector<HTMLTextAreaElement>('#map-spot-description')
const saveMapSpotBtnEl = document.querySelector<HTMLButtonElement>('#save-map-spot')
const cancelMapSpotBtnEl = document.querySelector<HTMLButtonElement>('#cancel-map-spot')
const savedSpotSelectEl = document.querySelector<HTMLSelectElement>('#saved-spot-select')
const goToSavedSpotBtnEl = document.querySelector<HTMLButtonElement>('#go-to-saved-spot')
const spotEditorEl = document.querySelector<HTMLDivElement>('#spot-editor')
const spotEditorTitleEl = document.querySelector<HTMLParagraphElement>('#spot-editor-title')
const spotEditorMetaEl = document.querySelector<HTMLParagraphElement>('#spot-editor-meta')
const spotNameEl = document.querySelector<HTMLInputElement>('#spot-name')
const spotDescriptionEl = document.querySelector<HTMLTextAreaElement>('#spot-description')
const saveSpotBtnEl = document.querySelector<HTMLButtonElement>('#save-spot')
const cancelSpotBtnEl = document.querySelector<HTMLButtonElement>('#cancel-spot')
const refreshWeatherBtn = document.querySelector<HTMLButtonElement>('#refresh-weather')
const spotListEl = document.querySelector<HTMLUListElement>('#spot-list')
const toggleControlsBtnEl = document.querySelector<HTMLButtonElement>('#toggle-controls')
const overlayControlsEl = document.querySelector<HTMLElement>('#overlay-controls')
const basemapSelectEl = document.querySelector<HTMLSelectElement>('#basemap-select')
const basemapStatusEl = document.querySelector<HTMLParagraphElement>('#basemap-status')
const imageryDateEl = document.querySelector<HTMLInputElement>('#imagery-date')
const imageryStatusEl = document.querySelector<HTMLParagraphElement>('#imagery-status')
const depthToggleEl = document.querySelector<HTMLInputElement>('#depth-toggle')
const depthOpacityEl = document.querySelector<HTMLInputElement>('#depth-opacity')
const depthLabelsToggleEl = document.querySelector<HTMLInputElement>('#depth-labels-toggle')
const depthStatusEl = document.querySelector<HTMLParagraphElement>('#depth-status')
const contourToggleEl = document.querySelector<HTMLInputElement>('#contour-toggle')
const contourUrlEl = document.querySelector<HTMLInputElement>('#contour-url')
const loadContoursBtnEl = document.querySelector<HTMLButtonElement>('#load-contours')
const contourStatusEl = document.querySelector<HTMLParagraphElement>('#contour-status')
const accessToggleEl = document.querySelector<HTMLInputElement>('#access-toggle')
const accessStatusEl = document.querySelector<HTMLParagraphElement>('#access-status')
const lakeSwitcherEl = document.querySelector<HTMLDivElement>('#lake-switcher')
if (!centerReadout || !weatherEl || !waterOpsEl || !lakeProfileEl || !mapSpotEditorEl || !mapSpotEditorTitleEl || !mapSpotEditorMetaEl || !mapSpotNameEl || !mapSpotDescriptionEl || !saveMapSpotBtnEl || !cancelMapSpotBtnEl || !savedSpotSelectEl || !goToSavedSpotBtnEl || !spotEditorEl || !spotEditorTitleEl || !spotEditorMetaEl || !spotNameEl || !spotDescriptionEl || !saveSpotBtnEl || !cancelSpotBtnEl || !refreshWeatherBtn || !spotListEl || !toggleControlsBtnEl || !overlayControlsEl || !basemapSelectEl || !basemapStatusEl || !imageryDateEl || !imageryStatusEl || !depthToggleEl || !depthOpacityEl || !depthLabelsToggleEl || !depthStatusEl || !contourToggleEl || !contourUrlEl || !loadContoursBtnEl || !contourStatusEl || !accessToggleEl || !accessStatusEl) {
  throw new Error('Required UI elements are missing')
}
if (!lakeSwitcherEl) {
  throw new Error('Lake switcher is missing')
}

const centerReadoutElement = centerReadout
const weatherElement = weatherEl
const waterOpsElement = waterOpsEl
const lakeProfileElement = lakeProfileEl
const mapSpotEditor = mapSpotEditorEl
const mapSpotEditorTitle = mapSpotEditorTitleEl
const mapSpotEditorMeta = mapSpotEditorMetaEl
const mapSpotNameInput = mapSpotNameEl
const mapSpotDescriptionInput = mapSpotDescriptionEl
const saveMapSpotButton = saveMapSpotBtnEl
const cancelMapSpotButton = cancelMapSpotBtnEl
const savedSpotSelect = savedSpotSelectEl
const goToSavedSpotButton = goToSavedSpotBtnEl
const spotEditor = spotEditorEl
const spotEditorTitle = spotEditorTitleEl
const spotEditorMeta = spotEditorMetaEl
const spotNameInput = spotNameEl
const spotDescriptionInput = spotDescriptionEl
const saveSpotButton = saveSpotBtnEl
const cancelSpotButton = cancelSpotBtnEl
const refreshWeatherButton = refreshWeatherBtn
const spotListElement = spotListEl
const toggleControlsButton = toggleControlsBtnEl
const overlayControls = overlayControlsEl
const basemapSelect = basemapSelectEl
const basemapStatus = basemapStatusEl
const imageryDate = imageryDateEl
const imageryStatus = imageryStatusEl
const depthToggle = depthToggleEl
const depthOpacity = depthOpacityEl
const depthLabelsToggle = depthLabelsToggleEl
const depthStatus = depthStatusEl
const contourToggle = contourToggleEl
const contourUrl = contourUrlEl
const loadContoursButton = loadContoursBtnEl
const contourStatus = contourStatusEl
const accessToggle = accessToggleEl
const accessStatus = accessStatusEl
const lakeSwitcher = lakeSwitcherEl
const carouselTitle = document.querySelector<HTMLHeadingElement>('#carousel-title')
const carouselPrevButton = document.querySelector<HTMLButtonElement>('#carousel-prev')
const carouselNextButton = document.querySelector<HTMLButtonElement>('#carousel-next')
const carouselPanes = Array.from(document.querySelectorAll<HTMLElement>('[data-carousel-pane]'))

let enabledCarouselPanes: CarouselPaneId[] = [...defaultCarouselPaneOrder]

let activeCarouselIndex = 0

if (!carouselTitle || !carouselPrevButton || !carouselNextButton || carouselPanes.length === 0) {
  throw new Error('Carousel controls are missing')
}

let pendingSpot: SpotDraft | null = null
let pendingMapSpot: SpotDraft | null = null

function getCarouselPaneId(index: number): CarouselPaneId {
  return enabledCarouselPanes[(index + enabledCarouselPanes.length) % enabledCarouselPanes.length]
}

function setCarouselPane(nextPaneId: CarouselPaneId) {
  const nextIndex = enabledCarouselPanes.indexOf(nextPaneId)
  activeCarouselIndex = nextIndex >= 0 ? nextIndex : 0

  for (const pane of carouselPanes) {
    const isActive = pane.dataset.carouselPane === nextPaneId
    pane.hidden = !isActive
    pane.classList.toggle('is-active', isActive)
  }

  const activePaneId = enabledCarouselPanes[activeCarouselIndex]
  carouselTitle!.textContent =
    activePaneId === 'weather'
      ? 'Weather'
      : activePaneId === 'water-ops'
        ? 'Water'
        : activePaneId === 'lake-profile'
          ? 'Lake Details'
          : 'Saved Spots'
}

function stepCarousel(direction: 1 | -1) {
  if (!enabledCarouselPanes.length) {
    return
  }
  setCarouselPane(getCarouselPaneId(activeCarouselIndex + direction))
}

function setEnabledCarouselPanes(panes: CarouselPaneId[]) {
  enabledCarouselPanes = panes.length ? panes : [...defaultCarouselPaneOrder]

  for (const pane of carouselPanes) {
    const paneId = pane.dataset.carouselPane as CarouselPaneId
    const isEnabled = enabledCarouselPanes.includes(paneId)
    pane.classList.toggle('is-disabled', !isEnabled)
    if (!isEnabled) {
      pane.hidden = true
      pane.classList.remove('is-active')
    }
  }

  setCarouselPane(enabledCarouselPanes[0])
}

function renderLakeSwitcher() {
  lakeSwitcher.innerHTML = ''
  for (const profile of lakeProfiles) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = `meta-pill lake-pill${profile.id === activeLake.id ? ' is-active' : ''}`
    button.setAttribute('data-lake-id', profile.id)
    button.textContent = profile.name
    lakeSwitcher.appendChild(button)
  }
}

function getActiveUsgsSiteId(): string | null {
  return activeLake.usgsSiteId ?? null
}

async function setActiveLake(nextLakeId: string) {
  const nextLake = lakeProfilesById.get(nextLakeId)
  if (!nextLake || nextLake.id === activeLake.id) {
    return
  }

  activeLake = nextLake
  renderLakeSwitcher()

  const nextPanes = (activeLake.enabledCarouselPanes ?? [...defaultCarouselPaneOrder]).filter(
    (pane): pane is CarouselPaneId => defaultCarouselPaneOrder.includes(pane),
  )
  setEnabledCarouselPanes(nextPanes)

  map.flyTo({ center: activeLake.mapCenter, zoom: activeLake.defaultZoom, essential: true })
  clearPendingSpot()
  clearMapPendingSpot()
  renderSpots()
  renderLakeProfile()
  await refreshIntelData()
}

carouselPrevButton.addEventListener('click', () => {
  stepCarousel(-1)
})

carouselNextButton.addEventListener('click', () => {
  stepCarousel(1)
})

const map = new maplibregl.Map({
  container: 'map',
  style: {
    version: 8,
    sources: {},
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: {
          'background-color': '#d6e5ec',
        },
      },
    ],
  },
  center: activeLake.mapCenter,
  zoom: activeLake.defaultZoom,
})

const depthTileUrl =
  'https://wms.gebco.net/2025/mapserv?service=WMS&request=GetMap&version=1.1.1&layers=gebco_2025&styles=&format=image/png&transparent=true&srs=EPSG:3857&bbox={bbox-epsg-3857}&width=256&height=256'
let depthLabelsRequestToken = 0
let satelliteHistoryDate = getDefaultImageryDate()
let accessRequestToken = 0
let accessMarkers = new Map<string, maplibregl.Marker>()
let accessPois: AccessPoi[] = []
let accessFetchDebounceId: number | null = null
let lastAccessSignature = ''
let lastAccessLoadedAt = 0
const accessCache = new Map<string, AccessPoi[]>()
const accessEndpoints = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter',
]

map.addControl(new maplibregl.NavigationControl(), 'top-right')

function addBaseMaps() {
  if (!map.getSource(BASEMAP_STREETS_SOURCE_ID)) {
    map.addSource(BASEMAP_STREETS_SOURCE_ID, {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: 'Map data: OpenStreetMap contributors',
    })
  }

  if (!map.getLayer(BASEMAP_STREETS_LAYER_ID)) {
    map.addLayer({
      id: BASEMAP_STREETS_LAYER_ID,
      type: 'raster',
      source: BASEMAP_STREETS_SOURCE_ID,
      layout: { visibility: 'visible' },
    })
  }

  if (!map.getSource(BASEMAP_TOPO_SOURCE_ID)) {
    map.addSource(BASEMAP_TOPO_SOURCE_ID, {
      type: 'raster',
      tiles: ['https://tile.opentopomap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: 'Map data: OpenTopoMap, OpenStreetMap contributors',
    })
  }

  if (!map.getLayer(BASEMAP_TOPO_LAYER_ID)) {
    map.addLayer({
      id: BASEMAP_TOPO_LAYER_ID,
      type: 'raster',
      source: BASEMAP_TOPO_SOURCE_ID,
      layout: { visibility: 'none' },
    })
  }

  if (!map.getSource(BASEMAP_SAT_SOURCE_ID)) {
    map.addSource(BASEMAP_SAT_SOURCE_ID, {
      type: 'raster',
      tiles: ['https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
      tileSize: 256,
      attribution: 'Imagery: Esri',
    })
  }

  if (!map.getLayer(BASEMAP_SAT_LAYER_ID)) {
    map.addLayer({
      id: BASEMAP_SAT_LAYER_ID,
      type: 'raster',
      source: BASEMAP_SAT_SOURCE_ID,
      layout: { visibility: 'none' },
    })
  }

  if (!map.getSource(BASEMAP_HISTORY_SOURCE_ID)) {
    map.addSource(BASEMAP_HISTORY_SOURCE_ID, {
      type: 'raster',
      tiles: [buildGibsTileUrl(satelliteHistoryDate)],
      tileSize: 256,
      attribution: 'Imagery: NASA GIBS (MODIS Terra TrueColor)',
    })
  }

  if (!map.getLayer(BASEMAP_HISTORY_LAYER_ID)) {
    map.addLayer({
      id: BASEMAP_HISTORY_LAYER_ID,
      type: 'raster',
      source: BASEMAP_HISTORY_SOURCE_ID,
      layout: { visibility: 'none' },
    })
  }

  if (!map.getSource(BASEMAP_LABELS_SOURCE_ID)) {
    map.addSource(BASEMAP_LABELS_SOURCE_ID, {
      type: 'raster',
      tiles: ['https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'],
      tileSize: 256,
      attribution: 'Boundaries/labels: Esri',
    })
  }

  if (!map.getLayer(BASEMAP_LABELS_LAYER_ID)) {
    map.addLayer({
      id: BASEMAP_LABELS_LAYER_ID,
      type: 'raster',
      source: BASEMAP_LABELS_SOURCE_ID,
      layout: { visibility: 'none' },
      paint: {
        'raster-opacity': 0.95,
      },
    })
  }
}

function setBaseMap(mode: BaseMapMode) {
  const states: Record<BaseMapMode, string> = {
    streets: 'Street map active.',
    topo: 'Topographic map active.',
    satellite: 'Satellite imagery active with boundaries/labels.',
    'satellite-history': `Timestamped satellite active (${satelliteHistoryDate}).`,
  }

  map.setLayoutProperty(BASEMAP_STREETS_LAYER_ID, 'visibility', mode === 'streets' ? 'visible' : 'none')
  map.setLayoutProperty(BASEMAP_TOPO_LAYER_ID, 'visibility', mode === 'topo' ? 'visible' : 'none')
  map.setLayoutProperty(BASEMAP_SAT_LAYER_ID, 'visibility', mode === 'satellite' ? 'visible' : 'none')
  map.setLayoutProperty(BASEMAP_HISTORY_LAYER_ID, 'visibility', mode === 'satellite-history' ? 'visible' : 'none')
  map.setLayoutProperty(BASEMAP_LABELS_LAYER_ID, 'visibility', mode === 'satellite' ? 'visible' : 'none')

  basemapStatus.textContent = states[mode]
  if (mode === 'satellite-history') {
    imageryStatus.textContent =
      `NASA GIBS date in use: ${satelliteHistoryDate}. Adjust date to view recent history.`
  }
}

function getDefaultImageryDate(): string {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() - 1)
  return date.toISOString().slice(0, 10)
}

function buildGibsTileUrl(date: string): string {
  return `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`
}

function setImageryHistoryDate(dateValue: string) {
  satelliteHistoryDate = dateValue
  const source = map.getSource(BASEMAP_HISTORY_SOURCE_ID) as maplibregl.RasterTileSource | undefined
  if (source) {
    source.setTiles([buildGibsTileUrl(satelliteHistoryDate)])
  }

  imageryStatus.textContent =
    `NASA GIBS date in use: ${satelliteHistoryDate}.`

  if (basemapSelect.value === 'satellite-history') {
    setBaseMap('satellite-history')
  }
}

function addDepthOverlay() {
  if (!map.getSource(DEPTH_SOURCE_ID)) {
    map.addSource(DEPTH_SOURCE_ID, {
      type: 'raster',
      tiles: [depthTileUrl],
      tileSize: 256,
      attribution:
        'Bathymetry imagery: GEBCO Compilation Group',
    })
  }

  if (!map.getLayer(DEPTH_LAYER_ID)) {
    map.addLayer({
      id: DEPTH_LAYER_ID,
      type: 'raster',
      source: DEPTH_SOURCE_ID,
      paint: {
        'raster-opacity': Number(depthOpacity.value),
      },
    }, BASEMAP_LABELS_LAYER_ID)
  }
}

function setDepthVisibility(enabled: boolean) {
  if (!map.getLayer(DEPTH_LAYER_ID)) {
    return
  }

  map.setLayoutProperty(DEPTH_LAYER_ID, 'visibility', enabled ? 'visible' : 'none')
}

function ensureDepthLabelsLayer() {
  if (!map.getSource(DEPTH_LABELS_SOURCE_ID)) {
    map.addSource(DEPTH_LABELS_SOURCE_ID, {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [],
      },
    })
  }

  if (!map.getLayer(DEPTH_LABELS_LAYER_ID)) {
    map.addLayer({
      id: DEPTH_LABELS_LAYER_ID,
      type: 'symbol',
      source: DEPTH_LABELS_SOURCE_ID,
      layout: {
        'text-field': ['get', 'depthFtLabel'],
        'text-size': 11,
        'text-allow-overlap': false,
      },
      paint: {
        'text-color': '#0a3551',
        'text-halo-color': '#ffffff',
        'text-halo-width': 1.5,
      },
    })
  }
}

function setDepthLabelsVisibility(enabled: boolean) {
  if (!map.getLayer(DEPTH_LABELS_LAYER_ID)) {
    return
  }
  map.setLayoutProperty(DEPTH_LABELS_LAYER_ID, 'visibility', enabled ? 'visible' : 'none')
}

function ensureContourLayer() {
  if (!map.getSource(CONTOUR_SOURCE_ID)) {
    map.addSource(CONTOUR_SOURCE_ID, {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [],
      },
    })
  }

  if (!map.getLayer(CONTOUR_LAYER_ID)) {
    map.addLayer({
      id: CONTOUR_LAYER_ID,
      type: 'line',
      source: CONTOUR_SOURCE_ID,
      layout: {
        visibility: 'none',
      },
      paint: {
        'line-color': '#a01818',
        'line-width': 1.4,
        'line-opacity': 0.9,
      },
    })
  }
}

function clearAccessPois() {
  for (const marker of accessMarkers.values()) {
    marker.remove()
  }
  accessMarkers.clear()
  accessPois = []
}

function clearAccessMarkers() {
  for (const marker of accessMarkers.values()) {
    marker.remove()
  }
  accessMarkers.clear()
}

function formatAccessType(type: AccessPoiType): string {
  if (type === 'marina') {
    return 'Marina'
  }
  if (type === 'ramp') {
    return 'Boat ramp'
  }
  return 'Resort'
}

function accessColor(type: AccessPoiType): string {
  if (type === 'marina') {
    return '#3bb6ff'
  }
  if (type === 'ramp') {
    return '#7cf29f'
  }
  return '#f0c85d'
}

function getMapBBox(): [number, number, number, number] {
  const bounds = map.getBounds()
  return [bounds.getSouth(), bounds.getWest(), bounds.getNorth(), bounds.getEast()]
}

function getAccessSignature() {
  const bounds = map.getBounds()
  const center = map.getCenter()
  const rounded = (value: number) => value.toFixed(2)
  return [
    rounded(bounds.getSouth()),
    rounded(bounds.getWest()),
    rounded(bounds.getNorth()),
    rounded(bounds.getEast()),
    rounded(center.lat),
    rounded(center.lng),
    Math.round(map.getZoom()).toString(),
  ].join('|')
}

function accessQueryForBBox([south, west, north, east]: [number, number, number, number]): string {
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

function accessPoiFromElement(element: any): AccessPoi | null {
  const tags = element?.tags ?? {}
  const name = typeof tags.name === 'string' && tags.name.trim() ? tags.name.trim() : null
  const lat = typeof element.lat === 'number' ? element.lat : typeof element.center?.lat === 'number' ? element.center.lat : null
  const lon = typeof element.lon === 'number' ? element.lon : typeof element.center?.lon === 'number' ? element.center.lon : null

  if (lat === null || lon === null) {
    return null
  }

  const rawType = tags.leisure === 'marina' ? 'marina' : tags.tourism === 'resort' ? 'resort' : 'ramp'
  const details =
    rawType === 'marina'
      ? 'Marina'
      : rawType === 'ramp'
        ? 'Boat ramp'
        : 'Resort'

  return {
    id: `${element.type}/${element.id}`,
    name: name ?? `${formatAccessType(rawType)} nearby`,
    type: rawType,
    lat,
    lon,
    details,
  }
}

function renderAccessPois() {
  if (!accessToggle.checked) {
    clearAccessMarkers()
    accessStatus.textContent = 'Access overlay disabled.'
    return
  }

  if (!accessPois.length) {
    if (accessMarkers.size > 0) {
      accessStatus.textContent = 'No new access points found in the current view; keeping the last visible points.'
      return
    }

    accessStatus.textContent = 'No resorts, marinas, or ramps found in the current view.'
    return
  }

  clearAccessMarkers()

  for (const poi of accessPois) {
    const marker = new maplibregl.Marker({ color: accessColor(poi.type) })
      .setLngLat([poi.lon, poi.lat])
      .setPopup(
        new maplibregl.Popup({ offset: 20 }).setHTML(`
          <div class="spot-popup">
            <strong>${poi.name}</strong>
            <p>${poi.details}</p>
            <span>${formatAccessType(poi.type)}</span>
            <button type="button" class="secondary access-save-button" data-save-access-id="${poi.id}">Save to spots</button>
          </div>
        `),
      )
      .addTo(map)

    marker.getElement().addEventListener('click', (event) => {
      event.stopPropagation()
      marker.togglePopup()
    })

    marker.getPopup().on('open', () => {
      const popupElement = marker.getPopup().getElement()
      const saveButton = popupElement?.querySelector<HTMLButtonElement>(`[data-save-access-id="${poi.id}"]`)
      if (!saveButton) {
        return
      }

      saveButton.addEventListener('click', (event) => {
        event.stopPropagation()
        openSpotEditorFromAccessPoi(poi)
      })
    })

    accessMarkers.set(poi.id, marker)
  }

  accessStatus.textContent = `Showing ${accessPois.length} access points from OpenStreetMap.`
}

function scheduleFetchAccessPois() {
  if (accessFetchDebounceId !== null) {
    window.clearTimeout(accessFetchDebounceId)
  }

  accessFetchDebounceId = window.setTimeout(() => {
    void fetchAccessPois()
  }, 750)
}

async function fetchAccessPois() {
  if (!accessToggle.checked) {
    clearAccessPois()
    renderAccessPois()
    return
  }

  const signature = getAccessSignature()
  const cached = accessCache.get(signature)
  const now = Date.now()

  if (cached && signature === lastAccessSignature && now - lastAccessLoadedAt < 300000) {
    accessPois = cached
    renderAccessPois()
    return
  }

  if (cached && now - lastAccessLoadedAt < 300000) {
    accessPois = cached
    renderAccessPois()
    return
  }

  const token = ++accessRequestToken
  accessStatus.textContent = 'Loading access points...'

  try {
    const queryBody = `data=${encodeURIComponent(accessQueryForBBox(getMapBBox()))}`
    let response: Response | null = null
    let lastErrorStatus: number | null = null

    for (const endpoint of accessEndpoints) {
      try {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          },
          body: queryBody,
        })

        if (response.ok) {
          break
        }

        lastErrorStatus = response.status

        if (response.status !== 429 && response.status !== 504 && response.status !== 502) {
          continue
        }
      } catch {
        lastErrorStatus = null
        continue
      }
    }

    if (!response || !response.ok) {
      if (accessPois.length || accessMarkers.size) {
        accessStatus.textContent = 'Access service busy; showing cached points from the last successful load.'
        renderAccessPois()
        return
      }

      throw new Error(`Access request failed with ${response?.status ?? lastErrorStatus ?? 'unknown status'}`)
    }

    const payload = await response.json()
    const elements = Array.isArray(payload?.elements) ? payload.elements : []
    const pois = (elements as any[])
      .map((element): AccessPoi | null => accessPoiFromElement(element))
      .filter((item): item is AccessPoi => item !== null)
      .slice(0, 80)

    if (token !== accessRequestToken) {
      return
    }

    accessPois = pois
    accessCache.set(signature, pois)
    lastAccessSignature = signature
    lastAccessLoadedAt = now
    renderAccessPois()
  } catch (error) {
    if (token !== accessRequestToken) {
      return
    }
    if (accessPois.length || accessMarkers.size) {
      accessStatus.textContent = `Access service busy; showing cached points from the last successful load.`
      renderAccessPois()
      return
    }

    accessPois = []
    accessStatus.textContent = `Unable to load access points: ${(error as Error).message}`
  }
}

function setContourVisibility(enabled: boolean) {
  if (!map.getLayer(CONTOUR_LAYER_ID)) {
    return
  }
  map.setLayoutProperty(CONTOUR_LAYER_ID, 'visibility', enabled ? 'visible' : 'none')
}

async function loadContoursFromUrl(urlValue: string) {
  contourStatus.textContent = 'Loading contour GeoJSON...'
  try {
    const response = await fetch(urlValue)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()
    const source = map.getSource(CONTOUR_SOURCE_ID) as maplibregl.GeoJSONSource | undefined
    if (!source || !data || data.type !== 'FeatureCollection' || !Array.isArray(data.features)) {
      throw new Error('Not a valid GeoJSON FeatureCollection')
    }

    const contourCount = data.features.filter((feature: any) => {
      const geomType = feature?.geometry?.type
      return geomType === 'LineString' || geomType === 'MultiLineString'
    }).length

    source.setData(data)
    contourToggle.checked = true
    setContourVisibility(true)
    contourStatus.textContent = `Loaded ${contourCount} contour line features.`
  } catch (error) {
    contourStatus.textContent = `Unable to load contours: ${(error as Error).message}`
  }
}

async function fetchDepthMetersAt(lat: number, lon: number, zoom: number): Promise<number | null> {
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

  const response = await fetch(url.toString())
  if (!response.ok) {
    return null
  }
  const text = await response.text()
  const match = text.match(/value_list\s*=\s*'(-?\d+(?:\.\d+)?)'/)
  if (!match) {
    return null
  }
  return Number(match[1])
}

async function refreshDepthLabels() {
  if (!depthLabelsToggle.checked) {
    return
  }

  const source = map.getSource(DEPTH_LABELS_SOURCE_ID) as maplibregl.GeoJSONSource | undefined
  if (!source) {
    return
  }

  const token = ++depthLabelsRequestToken
  const bounds = map.getBounds()
  const zoom = map.getZoom()

  // Keep request volume small while still giving readable "every so often" labels.
  const cols = zoom >= 10 ? 5 : 4
  const rows = zoom >= 10 ? 4 : 3
  const points: Array<{ lat: number; lon: number }> = []

  for (let r = 1; r <= rows; r++) {
    const lat = bounds.getSouth() + ((bounds.getNorth() - bounds.getSouth()) * r) / (rows + 1)
    for (let c = 1; c <= cols; c++) {
      const lon = bounds.getWest() + ((bounds.getEast() - bounds.getWest()) * c) / (cols + 1)
      points.push({ lat, lon })
    }
  }

  const results = await Promise.all(
    points.map(async (point) => {
      const meters = await fetchDepthMetersAt(point.lat, point.lon, zoom)
      return { ...point, meters }
    }),
  )

  if (token !== depthLabelsRequestToken) {
    return
  }

  const features = results
    .filter((item) => item.meters !== null && item.meters < 0)
    .map((item) => {
      const feet = Math.abs((item.meters ?? 0) * 3.28084)
      return {
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [item.lon, item.lat],
        },
        properties: {
          depthFtLabel: `${Math.round(feet)} ft`,
        },
      }
    })

  source.setData({
    type: 'FeatureCollection',
    features,
  })

  if (!features.length) {
    depthStatus.textContent =
      'No water-depth labels visible here. GEBCO is strongest for ocean/coastal seabed, not many inland lakes.'
  } else {
    depthStatus.textContent =
      'Sampled depth labels shown in feet for visible map area (GEBCO ocean/coastal coverage).'
  }
}

function setControlsCollapsed(collapsed: boolean) {
  overlayControls.classList.toggle('collapsed', collapsed)
  toggleControlsButton.setAttribute('aria-expanded', collapsed ? 'false' : 'true')
  toggleControlsButton.textContent = collapsed ? 'Layers' : 'Close Layers'
  toggleControlsButton.classList.toggle('is-open', !collapsed)
}

const markers = new Map<string, maplibregl.Marker>()
let spots = loadSpots()

function getVisibleSpotsForActiveLake(): FishingSpot[] {
  return spots.filter((spot) => spot.lakeId === activeLake.id)
}

function loadSpots(): FishingSpot[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item): item is FishingSpot => {
        return (
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.lat === 'number' &&
          typeof item.lon === 'number'
        )
      })
      .map((item) => ({
        ...item,
        lakeId: typeof item.lakeId === 'string' && item.lakeId ? item.lakeId : lakeProfiles[0].id,
        description: typeof item.description === 'string' ? item.description : '',
      }))
  } catch {
    return []
  }
}

function saveSpots() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(spots))
}

function savePendingSpot() {
  if (!pendingSpot) {
    return
  }

  const draft = pendingSpot
  const targetSpotId = draft.editingSpotId
  const name = spotNameInput.value.trim() || draft.suggestedName
  const description = spotDescriptionInput.value.trim()

  if (pendingSpot.editingSpotId) {
    spots = spots.map((spot) => {
      if (spot.id !== draft.editingSpotId) {
        return spot
      }

      return {
        ...spot,
        name,
        description,
        accessType: draft.accessType ?? spot.accessType,
        lat: draft.lat,
        lon: draft.lon,
        lakeId: activeLake.id,
      }
    })
  } else {
    const newSpot: FishingSpot = {
      id: crypto.randomUUID(),
      lakeId: activeLake.id,
      name,
      description,
      accessType: draft.accessType,
      lat: draft.lat,
      lon: draft.lon,
      createdAt: new Date().toISOString(),
    }

    spots = [newSpot, ...spots]
  }

  saveSpots()
  renderSpots()
  goToSpotById(targetSpotId ?? getVisibleSpotsForActiveLake()[0]?.id ?? '')
  clearPendingSpot()
}

mapSpotEditor.classList.add('hidden')

function saveMapPendingSpot() {
  if (!pendingMapSpot) {
    return
  }

  const draft = pendingMapSpot
  const name = mapSpotNameInput.value.trim() || draft.suggestedName
  const description = mapSpotDescriptionInput.value.trim()

  const newSpot: FishingSpot = {
    id: crypto.randomUUID(),
    lakeId: activeLake.id,
    name,
    description,
    accessType: draft.accessType,
    lat: draft.lat,
    lon: draft.lon,
    createdAt: new Date().toISOString(),
  }

  spots = [newSpot, ...spots]
  saveSpots()
  renderSpots()
  goToSpotById(newSpot.id)
  clearMapPendingSpot()
}

function openSpotEditorFromAccessPoi(poi: AccessPoi) {
  clearPendingSpot()
  pendingMapSpot = {
    lat: poi.lat,
    lon: poi.lon,
    suggestedName: poi.name,
    accessType: poi.type,
  }

  mapSpotEditor.classList.remove('hidden')
  mapSpotEditorTitle.textContent = 'Save access point'
  mapSpotEditorMeta.textContent = `${poi.lat.toFixed(4)}, ${poi.lon.toFixed(4)}. Rename it or add a note before saving.`
  mapSpotNameInput.value = poi.name
  mapSpotDescriptionInput.value = poi.details
  mapSpotNameInput.focus()
}

function spotMarkerColor(spot: FishingSpot): string {
  if (spot.accessType) {
    return accessColor(spot.accessType)
  }

  return '#2e7d32'
}

function renderSpots() {
  for (const marker of markers.values()) {
    marker.remove()
  }
  markers.clear()

  savedSpotSelect.innerHTML = '<option value="">Jump to spot...</option>'
  spotListElement.innerHTML = ''

  const visibleSpots = getVisibleSpotsForActiveLake()

  if (!visibleSpots.length) {
    const empty = document.createElement('li')
    empty.className = 'empty'
    empty.textContent = 'No saved spots for this lake yet.'
    spotListElement.appendChild(empty)
  }

  for (const spot of visibleSpots) {
    const marker = new maplibregl.Marker({ color: spotMarkerColor(spot) })
      .setLngLat([spot.lon, spot.lat])
      .setPopup(
        new maplibregl.Popup({ offset: 20 }).setHTML(`
          <div class="spot-popup">
            <strong>${spot.name}</strong>
            ${spot.description ? `<p>${spot.description}</p>` : ''}
            <span>${spot.lat.toFixed(4)}, ${spot.lon.toFixed(4)}</span>
          </div>
        `),
      )
      .addTo(map)

    marker.getElement().addEventListener('click', (event) => {
      event.stopPropagation()
      marker.togglePopup()
    })

    markers.set(spot.id, marker)

    const option = document.createElement('option')
    option.value = spot.id
    option.textContent = spot.name
    savedSpotSelect.appendChild(option)

    const li = document.createElement('li')
    li.className = 'spot-item'
    li.innerHTML = `
      <div>
        <strong>${spot.name}</strong>
        ${spot.accessType ? `<span class="spot-type-badge" style="--spot-badge-color: ${accessColor(spot.accessType)};">${formatAccessType(spot.accessType)}</span>` : ''}
        ${spot.description ? `<p class="spot-desc">${spot.description}</p>` : ''}
        <p>${spot.lat.toFixed(4)}, ${spot.lon.toFixed(4)}</p>
      </div>
      <div class="spot-actions">
        <button type="button" data-go-id="${spot.id}" class="secondary">Go</button>
        <button type="button" data-edit-id="${spot.id}" class="secondary">Edit</button>
        <button type="button" data-id="${spot.id}" class="danger">Remove</button>
      </div>
    `
    spotListElement.appendChild(li)
  }
}

function goToSpotById(id: string) {
  const spot = spots.find((item) => item.id === id && item.lakeId === activeLake.id)
  if (!spot) {
    return
  }

  map.flyTo({ center: [spot.lon, spot.lat], zoom: Math.max(map.getZoom(), 12), essential: true })
  markers.get(id)?.togglePopup()
}

function openMapPendingSpot(lat: number, lon: number) {
  pendingMapSpot = {
    lat,
    lon,
    suggestedName: `Spot ${getVisibleSpotsForActiveLake().length + 1}`,
  }

  mapSpotEditor.classList.remove('hidden')
  mapSpotEditorTitle.textContent = 'New spot'
  mapSpotEditorMeta.textContent = `${lat.toFixed(4)}, ${lon.toFixed(4)}. Name it and add a note before saving.`
  mapSpotNameInput.value = pendingMapSpot.suggestedName
  mapSpotDescriptionInput.value = ''
  mapSpotNameInput.focus()
}

function clearMapPendingSpot() {
  pendingMapSpot = null
  mapSpotEditor.classList.add('hidden')
  mapSpotEditorTitle.textContent = 'New spot'
  mapSpotEditorMeta.textContent = 'Choose a name and description before saving.'
  mapSpotNameInput.value = ''
  mapSpotDescriptionInput.value = ''
}

function clearPendingSpot() {
  pendingSpot = null
  spotEditor.classList.add('hidden')
  spotEditorTitle.textContent = 'New spot'
  spotEditorMeta.textContent = 'Choose a name and description before saving.'
  spotNameInput.value = ''
  spotDescriptionInput.value = ''
}

function updateCenterReadout() {
  const center = map.getCenter()
  centerReadoutElement.textContent = `Lat ${center.lat.toFixed(4)}, Lon ${center.lng.toFixed(4)}`
}

function formatSigned(value: number, unit: string): string {
  const sign = value > 0 ? '+' : ''
  const magnitude = Math.abs(value) >= 100 ? value.toFixed(0) : value.toFixed(2)
  return `${sign}${magnitude} ${unit}`
}

function formatLevelDirection(deltaFt: number | null): string {
  if (deltaFt === null) {
    return 'N/A'
  }

  const absValue = Math.abs(deltaFt).toFixed(2)
  if (deltaFt > 0.05) {
    return `Rising ${absValue} ft (24h)`
  }
  if (deltaFt < -0.05) {
    return `Falling ${absValue} ft (24h)`
  }
  return 'Mostly steady (24h)'
}

function cToF(tempC: number): number {
  return (tempC * 9) / 5 + 32
}

function kmhToMph(kmh: number): number {
  return kmh * 0.621371
}

function mmToIn(mm: number): number {
  return mm / 25.4
}

function classifyPullState(streamflowCfs: number | null): { label: string; tone: 'calm' | 'moderate' | 'strong' | 'unknown' } {
  if (streamflowCfs === null) {
    return { label: 'Unknown pull', tone: 'unknown' }
  }

  if (streamflowCfs >= 25000) {
    return { label: 'Stronger pull', tone: 'strong' }
  }

  if (streamflowCfs >= 12000) {
    return { label: 'Moderate pull', tone: 'moderate' }
  }

  return { label: 'Calmer pull', tone: 'calm' }
}

function renderWaterOps(data: WaterOpsData) {
  const pull = classifyPullState(data.streamflowCfs)
  const observedLabel = data.observedAtIso
    ? new Date(data.observedAtIso).toLocaleString()
    : 'N/A'

  waterOpsElement.innerHTML = `
    <div class="water-ops-grid">
      <div class="water-ops-row">
        <span class="water-ops-label">Water Level (Gage)</span>
        <span class="water-ops-value">${data.gageHeightFt !== null ? `${data.gageHeightFt.toFixed(2)} ft` : 'N/A'}</span>
      </div>
      <div class="water-ops-row">
        <span class="water-ops-label">Water Level Direction</span>
        <span class="water-ops-value">${formatLevelDirection(data.gageTrend24hFt)}</span>
      </div>
      <div class="water-ops-row">
        <span class="water-ops-label">Release Rate Below Dam</span>
        <span class="water-ops-value">${data.streamflowCfs !== null ? `${Math.round(data.streamflowCfs).toLocaleString()} cubic ft/sec` : 'N/A'}</span>
      </div>
      <div class="water-ops-row">
        <span class="water-ops-label">24h Release Change</span>
        <span class="water-ops-value">${data.streamflowTrend24hCfs !== null ? formatSigned(data.streamflowTrend24hCfs, 'cubic ft/sec') : 'N/A'}</span>
      </div>
    </div>
    <div class="water-ops-meta">
      <span class="pill ${pull.tone}">${pull.label}</span>
      <span class="muted">Observed: ${observedLabel}</span>
    </div>
    <p class="muted">Tip: Release rate is water moving downstream. Higher values usually mean stronger current pull.</p>
  `
}

function renderLakeProfile() {
  const waterSupport = getActiveUsgsSiteId() ? 'Water operations pane active for this lake.' : 'Water operations pane hidden for this lake until a USGS site is configured.'
  lakeProfileElement.innerHTML = `
    <div class="lake-profile-grid">
      <div class="lake-profile-section">
        <span class="lake-profile-label">Region</span>
        <strong>${activeLake.region}</strong>
        <span class="lake-profile-muted">${activeLake.state.join(', ')}</span>
      </div>
      <div class="lake-profile-section">
        <span class="lake-profile-label">Primary species</span>
        <strong>${activeLake.primarySpecies.join(', ')}</strong>
      </div>
      <div class="lake-profile-section">
        <span class="lake-profile-label">Update cadence</span>
        <strong>${activeLake.updateCadence}</strong>
      </div>
      <div class="lake-profile-section">
        <span class="lake-profile-label">Data support</span>
        <strong>${waterSupport}</strong>
      </div>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Core questions</span>
      <ul class="lake-profile-list">
        ${activeLake.coreQuestions.map((question) => `<li>${question}</li>`).join('')}
      </ul>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Intelligence fields</span>
      <ul class="lake-profile-list lake-profile-chip-list">
        ${activeLake.intelligenceFields.map((field) => `<li>${field}</li>`).join('')}
      </ul>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Key zones</span>
      <ul class="lake-profile-list">
        ${activeLake.zones.map((zone) => `<li><strong>${zone.name}:</strong> ${zone.description}</li>`).join('')}
      </ul>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Access and orientation</span>
      <ul class="lake-profile-list">
        ${activeLake.accessPoints.map((point) => `<li><strong>${point.name}</strong> <span class="lake-profile-muted">(${point.type})</span><br />${point.note}</li>`).join('')}
      </ul>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Seasonal notes</span>
      <ul class="lake-profile-list">
        ${activeLake.seasonalNotes.map((note) => `<li>${note}</li>`).join('')}
      </ul>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Source notes</span>
      <ul class="lake-profile-list">
        ${activeLake.sourceNotes.map((note) => `<li>${note}</li>`).join('')}
      </ul>
    </div>
  `
}

function extractLatestAndFirst(values: Array<{ value: string; dateTime: string }>): { first: number; latest: number; observedAtIso: string } | null {
  const numeric = values
    .map((entry) => ({
      reading: Number(entry.value),
      dateTime: entry.dateTime,
    }))
    .filter((entry) => Number.isFinite(entry.reading))

  if (!numeric.length) {
    return null
  }

  const first = numeric[0]
  const latest = numeric[numeric.length - 1]
  return {
    first: first.reading,
    latest: latest.reading,
    observedAtIso: latest.dateTime,
  }
}

async function fetchWaterOperations() {
  const usgsSiteId = getActiveUsgsSiteId()
  if (!usgsSiteId) {
    waterOpsElement.innerHTML = '<p class="muted">Water operations are not configured yet for this lake.</p>'
    return
  }

  waterOpsElement.innerHTML = '<p>Loading water operations...</p>'

  const url = new URL('https://waterservices.usgs.gov/nwis/iv/')
  url.searchParams.set('format', 'json')
  url.searchParams.set('sites', usgsSiteId)
  url.searchParams.set('parameterCd', '00060,00065')
  url.searchParams.set('period', 'P2D')

  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Water request failed with ${response.status}`)
    }

    const payload = await response.json()
    const series = payload?.value?.timeSeries
    if (!Array.isArray(series)) {
      throw new Error('Unexpected USGS payload')
    }

    const flowSeries = series.find((entry: any) => entry?.variable?.variableCode?.[0]?.value === '00060')
    const gageSeries = series.find((entry: any) => entry?.variable?.variableCode?.[0]?.value === '00065')

    const flowValues = extractLatestAndFirst(flowSeries?.values?.[0]?.value ?? [])
    const gageValues = extractLatestAndFirst(gageSeries?.values?.[0]?.value ?? [])

    const waterOps: WaterOpsData = {
      gageHeightFt: gageValues?.latest ?? null,
      gageTrend24hFt: gageValues ? gageValues.latest - gageValues.first : null,
      streamflowCfs: flowValues?.latest ?? null,
      streamflowTrend24hCfs: flowValues ? flowValues.latest - flowValues.first : null,
      observedAtIso: gageValues?.observedAtIso ?? flowValues?.observedAtIso ?? null,
    }

    renderWaterOps(waterOps)
  } catch (error) {
    waterOpsElement.innerHTML = `<p class="error">Unable to load water operations: ${(error as Error).message}</p>`
  }
}

async function refreshIntelData() {
  await Promise.all([fetchWeatherForCenter(), fetchWaterOperations()])
}

async function fetchWeatherForCenter() {
  const center = map.getCenter()
  weatherElement.innerHTML = '<p>Loading weather...</p>'

  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.searchParams.set('latitude', center.lat.toString())
  url.searchParams.set('longitude', center.lng.toString())
  url.searchParams.set('current', 'temperature_2m,wind_speed_10m,precipitation,weather_code')

  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Weather request failed with ${response.status}`)
    }

    const data = await response.json()
    const current = data.current ?? {}

    const weather: WeatherData = {
      tempC: typeof current.temperature_2m === 'number' ? current.temperature_2m : null,
      windKmh: typeof current.wind_speed_10m === 'number' ? current.wind_speed_10m : null,
      precipitationMm: typeof current.precipitation === 'number' ? current.precipitation : null,
      weatherCode: typeof current.weather_code === 'number' ? current.weather_code : null,
    }

    const tempF = weather.tempC !== null ? cToF(weather.tempC) : null
    const windMph = weather.windKmh !== null ? kmhToMph(weather.windKmh) : null
    const precipIn = weather.precipitationMm !== null ? mmToIn(weather.precipitationMm) : null

    weatherElement.innerHTML = `
      <div class="weather-grid">
        <div class="weather-row">
          <span class="weather-label">Air Temp</span>
          <span class="weather-value">${tempF !== null ? `${tempF.toFixed(1)} F` : 'N/A'}</span>
        </div>
        <div class="weather-row">
          <span class="weather-label">Wind Speed</span>
          <span class="weather-value">${windMph !== null ? `${windMph.toFixed(1)} mph` : 'N/A'}</span>
        </div>
        <div class="weather-row">
          <span class="weather-label">Precipitation</span>
          <span class="weather-value">${precipIn !== null ? `${precipIn.toFixed(2)} in` : 'N/A'}</span>
        </div>
        <div class="weather-row">
          <span class="weather-label">Code</span>
          <span class="weather-value">${weather.weatherCode ?? 'N/A'}</span>
        </div>
      </div>
    `
  } catch (error) {
    weatherElement.innerHTML = `<p class="error">Unable to load weather: ${(error as Error).message}</p>`
  }
}

spotListElement.addEventListener('click', (event) => {
  const target = event.target as HTMLElement
  if (target.matches('button[data-id]')) {
    const id = target.getAttribute('data-id')
    if (!id) {
      return
    }

    spots = spots.filter((spot) => !(spot.id === id && spot.lakeId === activeLake.id))
    saveSpots()
    renderSpots()
    return
  }

  if (target.matches('button[data-go-id]')) {
    const id = target.getAttribute('data-go-id')
    if (id) {
      goToSpotById(id)
    }
    return
  }

  if (target.matches('button[data-edit-id]')) {
    const id = target.getAttribute('data-edit-id')
    if (!id) {
      return
    }

    const spot = spots.find((item) => item.id === id && item.lakeId === activeLake.id)
    if (!spot) {
      return
    }

    pendingSpot = {
      lat: spot.lat,
      lon: spot.lon,
      suggestedName: spot.name,
      editingSpotId: spot.id,
    }
    spotEditor.classList.remove('hidden')
    spotEditorTitle.textContent = 'Edit spot'
    spotEditorMeta.textContent = `${spot.lat.toFixed(4)}, ${spot.lon.toFixed(4)}. Update the details and save changes.`
    spotNameInput.value = spot.name
    spotDescriptionInput.value = spot.description
    spotNameInput.focus()
    return
  }
})

savedSpotSelect.addEventListener('change', () => {
  if (savedSpotSelect.value) {
    goToSpotById(savedSpotSelect.value)
  }
})

goToSavedSpotButton.addEventListener('click', () => {
  const id = savedSpotSelect.value
  if (id) {
    goToSpotById(id)
  }
})

saveSpotButton.addEventListener('click', () => {
  savePendingSpot()
})

cancelSpotButton.addEventListener('click', () => {
  clearPendingSpot()
})

saveMapSpotButton.addEventListener('click', () => {
  saveMapPendingSpot()
})

cancelMapSpotButton.addEventListener('click', () => {
  clearMapPendingSpot()
})

refreshWeatherButton.addEventListener('click', () => {
  void refreshIntelData()
})

lakeSwitcher.addEventListener('click', (event) => {
  const target = event.target as HTMLElement
  const button = target.closest<HTMLButtonElement>('[data-lake-id]')
  if (!button) {
    return
  }

  const nextLakeId = button.dataset.lakeId
  if (!nextLakeId) {
    return
  }

  void setActiveLake(nextLakeId)
})

basemapSelect.addEventListener('change', () => {
  setBaseMap(basemapSelect.value as BaseMapMode)
})

imageryDate.addEventListener('change', () => {
  const selected = imageryDate.value
  if (!selected) {
    return
  }
  setImageryHistoryDate(selected)
})

toggleControlsButton.addEventListener('click', () => {
  const isCollapsed = overlayControls.classList.contains('collapsed')
  setControlsCollapsed(!isCollapsed)
})

depthToggle.addEventListener('change', () => {
  setDepthVisibility(depthToggle.checked)
  depthStatus.textContent = depthToggle.checked
    ? 'Depth overlay enabled (GEBCO WMS).'
    : 'Depth overlay disabled.'
})

depthOpacity.addEventListener('input', () => {
  if (!map.getLayer(DEPTH_LAYER_ID)) {
    return
  }

  map.setPaintProperty(DEPTH_LAYER_ID, 'raster-opacity', Number(depthOpacity.value))
})

depthLabelsToggle.addEventListener('change', () => {
  setDepthLabelsVisibility(depthLabelsToggle.checked)
  if (depthLabelsToggle.checked) {
    void refreshDepthLabels()
  }
})

contourToggle.addEventListener('change', () => {
  setContourVisibility(contourToggle.checked)
  contourStatus.textContent = contourToggle.checked
    ? 'Inland contour overlay enabled.'
    : 'Inland contour overlay disabled.'
})

accessToggle.addEventListener('change', () => {
  if (accessToggle.checked) {
    scheduleFetchAccessPois()
  } else {
    clearAccessPois()
    accessStatus.textContent = 'Access overlay disabled.'
  }
})

loadContoursButton.addEventListener('click', () => {
  const urlValue = contourUrl.value.trim()
  if (!urlValue) {
    contourStatus.textContent = 'Enter a contour GeoJSON URL first.'
    return
  }
  void loadContoursFromUrl(urlValue)
})

map.on('moveend', () => {
  updateCenterReadout()
  void refreshDepthLabels()
  if (accessToggle.checked) {
    scheduleFetchAccessPois()
  }
})

map.on('error', () => {
  depthStatus.textContent =
    'Map source warning. If depth tiles are missing, GEBCO service may be unavailable in this region/time.'
})

map.on('click', (event) => {
  openMapPendingSpot(event.lngLat.lat, event.lngLat.lng)
})

map.on('load', () => {
  setControlsCollapsed(true)
  imageryDate.value = satelliteHistoryDate
  basemapSelect.value = 'satellite'
  renderLakeSwitcher()
  setEnabledCarouselPanes(activeLake.enabledCarouselPanes ?? [...defaultCarouselPaneOrder])
  addBaseMaps()
  setBaseMap(basemapSelect.value as BaseMapMode)
  addDepthOverlay()
  ensureDepthLabelsLayer()
  ensureContourLayer()
  setDepthLabelsVisibility(depthLabelsToggle.checked)
  setDepthVisibility(depthToggle.checked)
  setContourVisibility(contourToggle.checked)
  updateCenterReadout()
  void refreshDepthLabels()
  renderSpots()
  renderLakeProfile()
  if (accessToggle.checked) {
    scheduleFetchAccessPois()
  }
  void refreshIntelData()
})
