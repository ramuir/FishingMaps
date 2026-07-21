import './style.css'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { lakeProfiles, type LakeDetailTopic, type LakeProfile } from './data/lakeProfiles'
import { hotspotResearchQueueByLakeId, hotspotResearchSourceBacklog } from './data/hotspotResearchQueue'
import { lakeOfTheOzarksMajorArmsOverlay } from './data/lakeOfTheOzarksMajorArmsOverlay'
import { createProviderAdapters, type AccessPoiElement, type WaterOpsSeries } from './providers/providerAdapters'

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

type ProviderKey = 'weather' | 'water-ops' | 'access-poi' | 'contour-geojson' | 'depth-sample'
type ProviderRuntimeState = 'idle' | 'loading' | 'fresh' | 'stale' | 'unavailable' | 'circuit-open'

type ProviderPolicy = {
  timeoutMs: number
  retries: number
  failureThreshold: number
  circuitOpenMs: number
  staleTtlMs: number
}

type ProviderRuntime = {
  state: ProviderRuntimeState
  consecutiveFailures: number
  lastError: string | null
  lastSuccessAt: number | null
  lastAttemptAt: number | null
  circuitOpenUntil: number | null
}

type GeoJsonFeatureCollection = {
  type: 'FeatureCollection'
  features: Array<{ geometry?: { type?: string } }>
}

type ExperienceTrack = 'stable' | 'beta'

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
const ARM_REFERENCE_SOURCE_ID = 'arm-reference-source'
const ARM_REFERENCE_FILL_LAYER_ID = 'arm-reference-fill-layer'
const ARM_REFERENCE_LINE_LAYER_ID = 'arm-reference-line-layer'
const ARM_REFERENCE_HALO_LAYER_ID = 'arm-reference-halo-layer'
const ARM_REFERENCE_CORE_LAYER_ID = 'arm-reference-core-layer'
type BaseMapMode = 'streets' | 'topo' | 'satellite' | 'satellite-history'
const defaultCarouselPaneOrder = ['weather', 'water-ops', 'lake-profile', 'saved-spots'] as const
type CarouselPaneId = (typeof defaultCarouselPaneOrder)[number]

const providerPolicies: Record<ProviderKey, ProviderPolicy> = {
  weather: { timeoutMs: 7000, retries: 1, failureThreshold: 3, circuitOpenMs: 120000, staleTtlMs: 900000 },
  'water-ops': { timeoutMs: 9000, retries: 1, failureThreshold: 3, circuitOpenMs: 120000, staleTtlMs: 900000 },
  'access-poi': { timeoutMs: 10000, retries: 1, failureThreshold: 4, circuitOpenMs: 180000, staleTtlMs: 300000 },
  'contour-geojson': { timeoutMs: 12000, retries: 0, failureThreshold: 2, circuitOpenMs: 120000, staleTtlMs: 0 },
  'depth-sample': { timeoutMs: 10000, retries: 0, failureThreshold: 3, circuitOpenMs: 120000, staleTtlMs: 0 },
}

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
        <button id="experience-track-toggle" type="button" class="meta-pill experience-track-toggle" aria-pressed="false" aria-label="Switch to beta track">Track: Stable</button>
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
              <h2>Map Controls</h2>
            </div>

            <h3 class="control-section-title">Base</h3>
            <label class="stack-control" for="basemap-select">
              Basemap
              <select id="basemap-select">
                <option value="streets">Street (OSM)</option>
                <option value="topo">Topographic</option>
                <option value="satellite" selected>Satellite + boundaries</option>
              </select>
            </label>
            <p id="basemap-status" class="control-status" aria-live="polite"></p>

            <div class="divider"></div>

            <h3 class="control-section-title">Access</h3>
            <label class="row-control" for="access-toggle">
              <input id="access-toggle" type="checkbox" />
              Show live mapped access POIs (current view)
            </label>
            <p id="access-status" class="control-status" aria-live="polite"></p>

            <div id="prototype-controls" class="prototype-block" data-alpha-only hidden>
              <div class="divider"></div>
              <label id="imagery-date-control" class="stack-control" for="imagery-date" hidden>
                History snapshot date (beta)
                <input id="imagery-date" type="date" />
              </label>
              <p id="imagery-status" class="hint">Satellite-history date control appears only on Beta track.</p>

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
                <input id="depth-labels-toggle" type="checkbox" disabled />
                Show sampled depth labels (beta)
              </label>
              <p id="depth-status" class="hint">Depth overlay is off by default so lake-detail references remain the primary focus.</p>

              <div class="divider"></div>
              <h3 class="control-section-title">Contours</h3>
              <label class="row-control" for="contour-toggle">
                <input id="contour-toggle" type="checkbox" disabled />
                Enable inland contour overlay (dataset required)
              </label>
              <p id="contour-status" class="hint">No authoritative inland contour dataset is connected yet. Load a verified GeoJSON source before enabling this overlay.</p>

              <details class="advanced-controls">
                <summary>Advanced Data Source</summary>
                <label class="stack-control" for="contour-url">
                  Contour GeoJSON URL
                  <input id="contour-url" type="url" placeholder="https://.../lake-contours.geojson" />
                </label>
                <button id="load-contours" type="button" class="secondary">Load contours</button>
              </details>
            </div>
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
const imageryDateControlEl = document.querySelector<HTMLElement>('#imagery-date-control')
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
const experienceTrackToggleEl = document.querySelector<HTMLButtonElement>('#experience-track-toggle')
const prototypeControlsEl = document.querySelector<HTMLElement>('#prototype-controls')
if (!centerReadout || !weatherEl || !waterOpsEl || !lakeProfileEl || !mapSpotEditorEl || !mapSpotEditorTitleEl || !mapSpotEditorMetaEl || !mapSpotNameEl || !mapSpotDescriptionEl || !saveMapSpotBtnEl || !cancelMapSpotBtnEl || !savedSpotSelectEl || !goToSavedSpotBtnEl || !spotEditorEl || !spotEditorTitleEl || !spotEditorMetaEl || !spotNameEl || !spotDescriptionEl || !saveSpotBtnEl || !cancelSpotBtnEl || !refreshWeatherBtn || !spotListEl || !toggleControlsBtnEl || !overlayControlsEl || !basemapSelectEl || !basemapStatusEl || !imageryDateEl || !imageryDateControlEl || !imageryStatusEl || !depthToggleEl || !depthOpacityEl || !depthLabelsToggleEl || !depthStatusEl || !contourToggleEl || !contourUrlEl || !loadContoursBtnEl || !contourStatusEl || !accessToggleEl || !accessStatusEl) {
  throw new Error('Required UI elements are missing')
}
if (!lakeSwitcherEl || !experienceTrackToggleEl || !prototypeControlsEl) {
  throw new Error('Top navigation or prototype controls are missing')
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
const imageryDateControl = imageryDateControlEl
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
const experienceTrackToggle = experienceTrackToggleEl
const prototypeControls = prototypeControlsEl
const carouselTitle = document.querySelector<HTMLHeadingElement>('#carousel-title')

type LakeDetailMapFocus = NonNullable<LakeDetailTopic['mapFocus']>

type TopicFocusMarker = maplibregl.Marker

let topicFocusMarkers: TopicFocusMarker[] = []
let activeTopicFocus: LakeDetailMapFocus | null = null
let topicFocusRequestToken = 0
let currentExperienceTrack: ExperienceTrack = 'stable'

function setAlphaOnlyVisibility(enabled: boolean) {
  prototypeControls.hidden = !enabled
  const alphaOnlyBlocks = Array.from(document.querySelectorAll<HTMLElement>('[data-alpha-only]'))
  for (const block of alphaOnlyBlocks) {
    block.hidden = !enabled
  }
}

function setBasemapOptionsForTrack(track: ExperienceTrack) {
  const options = track === 'beta'
    ? [
      { value: 'streets', label: 'Street (OSM)' },
      { value: 'topo', label: 'Topographic' },
      { value: 'satellite', label: 'Satellite + boundaries' },
      { value: 'satellite-history', label: 'Satellite history (beta)' },
    ]
    : [
      { value: 'streets', label: 'Street (OSM)' },
      { value: 'topo', label: 'Topographic' },
      { value: 'satellite', label: 'Satellite + boundaries' },
    ]

  basemapSelect.innerHTML = options
    .map((option) => `<option value="${option.value}">${option.label}</option>`)
    .join('')
}

function updateExperienceTrackToggle(track: ExperienceTrack) {
  const isBeta = track === 'beta'
  experienceTrackToggle.textContent = isBeta ? 'Track: Beta' : 'Track: Stable'
  experienceTrackToggle.setAttribute('aria-pressed', isBeta ? 'true' : 'false')
  experienceTrackToggle.setAttribute('aria-label', isBeta ? 'Switch to stable track' : 'Switch to beta track')
  experienceTrackToggle.classList.toggle('is-beta', isBeta)
}

function applyExperienceTrack(track: ExperienceTrack) {
  currentExperienceTrack = track
  updateExperienceTrackToggle(track)
  setAlphaOnlyVisibility(track === 'beta')
  setBasemapOptionsForTrack(track)

  if (track === 'stable') {
    depthLabelsToggle.checked = false
    setDepthLabelsVisibility(false)
    contourToggle.checked = false
    setContourVisibility(false)
    setBaseMap('satellite')
    basemapSelect.value = 'satellite'
    return
  }

  basemapSelect.value = 'satellite'
  setBaseMap('satellite')
}

function clearTopicFocusMarkers() {
  for (const marker of topicFocusMarkers) {
    marker.remove()
  }
  topicFocusMarkers = []
}

function clearTopicFocusOverlay() {
  topicFocusRequestToken += 1
  clearTopicFocusMarkers()
  setArmReferenceOverlayVisibility(false)
  activeTopicFocus = null
}

function createTopicMarker(lng: number, lat: number, label: string, toneClass: string, accessibleLabel = label) {
  const markerElement = document.createElement('button')
  markerElement.type = 'button'
  markerElement.className = `lake-topic-focus-marker ${toneClass}`
  markerElement.setAttribute('aria-label', accessibleLabel)
  markerElement.title = accessibleLabel
  markerElement.textContent = label
  const marker = new maplibregl.Marker({ element: markerElement, anchor: 'bottom' })
    .setLngLat([lng, lat])
    .addTo(map)
  markerElement.addEventListener('click', (event) => {
    event.stopPropagation()
  })
  topicFocusMarkers.push(marker)
}

async function renderTopicFocusOverlay(topic: LakeDetailTopic) {
  const focus = topic.mapFocus
  if (!focus) {
    return
  }

  if (activeTopicFocus === focus) {
    clearTopicFocusOverlay()
    renderLakeProfile()
    return
  }

  clearTopicFocusOverlay()
  activeTopicFocus = focus
  renderLakeProfile()

  if (focus === 'mile-marker') {
    const mileMarkers = activeLake.mileMarkers ?? []
    if (!mileMarkers.length) {
      accessStatus.textContent = 'No curated mile-marker coordinates are loaded for this lake yet.'
      return
    }

    const bounds = new maplibregl.LngLatBounds()
    for (const marker of mileMarkers) {
      createTopicMarker(marker.lon, marker.lat, marker.marker, 'focus-mile', `${marker.marker}: ${marker.note}`)
      bounds.extend([marker.lon, marker.lat])
    }

    if (mileMarkers.length === 1) {
      map.flyTo({ center: [mileMarkers[0].lon, mileMarkers[0].lat], zoom: Math.max(activeLake.defaultZoom + 1.5, 11), essential: true })
    } else {
      map.fitBounds(bounds, { padding: 80, maxZoom: 11.5, essential: true })
    }

    accessStatus.textContent = `Lake Details is showing ${mileMarkers.length} curated mile-marker references from the lake profile.`
    return
  }

  if (focus === 'arm') {
    const armReferences = activeLake.majorArms ?? []
    if (!armReferences.length) {
      accessStatus.textContent = 'No curated major-arm reference coordinates are loaded for this lake yet.'
      return
    }

    setArmReferenceOverlayData()
    setArmReferenceOverlayVisibility(true)

    const bounds = new maplibregl.LngLatBounds()
    for (const arm of armReferences) {
      createTopicMarker(arm.lon, arm.lat, arm.name, 'focus-arm', `${arm.name}: ${arm.note}`)
      bounds.extend([arm.lon, arm.lat])
    }

    if (armReferences.length === 1) {
      map.flyTo({ center: [armReferences[0].lon, armReferences[0].lat], zoom: Math.max(activeLake.defaultZoom + 1.5, 11), essential: true })
    } else {
      map.fitBounds(bounds, { padding: 80, maxZoom: 11.5, essential: true })
    }

    accessStatus.textContent = `Lake Details is showing ${armReferences.length} curated major-arm reference points from the lake profile.`
    return
  }

  if (focus === 'hotspot') {
    const candidates = hotspotResearchQueueByLakeId[activeLake.id] ?? []
    const backlogSources = hotspotResearchSourceBacklog[activeLake.id] ?? []

    if (!candidates.length) {
      accessStatus.textContent = `Known good fishing spots are in research mode. ${backlogSources.length} source feeds are tracked for this lake and await vetted coordinates.`
      return
    }

    accessStatus.textContent = `Known good fishing spots are in research mode with ${candidates.length} source-attributed candidates queued for verification before map activation.`
    return
  }

  if (focus === 'resort') {
    const resortPoints = activeLake.accessPoints
      .filter((point) => point.type === 'resort' || point.type === 'marina')

    if (!resortPoints.length) {
      accessStatus.textContent = 'No curated resort coordinates are loaded for this lake yet. Add verified resort or marina references to activate this topic.'
      return
    }

    const bounds = new maplibregl.LngLatBounds()
    for (const point of resortPoints) {
      const resortType: AccessPoiType = point.type === 'marina' ? 'marina' : 'resort'
      createTopicMarker(point.lon, point.lat, formatAccessType(resortType), `focus-${resortType}`, point.name)
      bounds.extend([point.lon, point.lat])
    }

    if (resortPoints.length === 1) {
      map.flyTo({ center: [resortPoints[0].lon, resortPoints[0].lat], zoom: Math.max(activeLake.defaultZoom + 1.5, 11), essential: true })
    } else {
      map.fitBounds(bounds, { padding: 80, maxZoom: 12, essential: true })
    }

    accessStatus.textContent = `Lake Details is showing ${resortPoints.length} curated resort references from the lake profile.`
    return
  }

  if (focus !== 'access') {
    accessStatus.textContent = 'No verified map dataset is connected for this topic yet.'
    return
  }

  const profileAccessPoints = activeLake.accessPoints
    .filter((point) => point.type === 'ramp')

  if (!profileAccessPoints.length) {
    accessStatus.textContent = 'No curated boat-ramp coordinates are loaded for this lake yet.'
    return
  }

  const bounds = new maplibregl.LngLatBounds()
  for (const point of profileAccessPoints) {
    const accessType: AccessPoiType = point.type === 'marina' || point.type === 'ramp' || point.type === 'resort'
      ? point.type
      : 'ramp'
    createTopicMarker(point.lon, point.lat, formatAccessType(accessType), `focus-${accessType}`, point.name)
    bounds.extend([point.lon, point.lat])
  }

  if (profileAccessPoints.length === 1) {
    map.flyTo({ center: [profileAccessPoints[0].lon, profileAccessPoints[0].lat], zoom: Math.max(activeLake.defaultZoom + 1.5, 11), essential: true })
  } else {
    map.fitBounds(bounds, { padding: 80, maxZoom: 12, essential: true })
  }

  accessStatus.textContent = `Lake Details is showing ${profileAccessPoints.length} curated boat-ramp references from the lake profile.`
}

lakeProfileElement.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null
  const topicButton = target?.closest<HTMLButtonElement>('[data-lake-topic-focus]')
  if (!topicButton) {
    return
  }

  const focus = topicButton.dataset.lakeTopicFocus as LakeDetailMapFocus | undefined
  const topic = activeLake.detailTopics.find((detailTopic) => detailTopic.mapFocus === focus)
  if (!focus || !topic) {
    return
  }

  void renderTopicFocusOverlay(topic)
})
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
  clearTopicFocusOverlay()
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
const providerAdapters = createProviderAdapters()

const providerRuntime: Record<ProviderKey, ProviderRuntime> = {
  weather: { state: 'idle', consecutiveFailures: 0, lastError: null, lastSuccessAt: null, lastAttemptAt: null, circuitOpenUntil: null },
  'water-ops': { state: 'idle', consecutiveFailures: 0, lastError: null, lastSuccessAt: null, lastAttemptAt: null, circuitOpenUntil: null },
  'access-poi': { state: 'idle', consecutiveFailures: 0, lastError: null, lastSuccessAt: null, lastAttemptAt: null, circuitOpenUntil: null },
  'contour-geojson': { state: 'idle', consecutiveFailures: 0, lastError: null, lastSuccessAt: null, lastAttemptAt: null, circuitOpenUntil: null },
  'depth-sample': { state: 'idle', consecutiveFailures: 0, lastError: null, lastSuccessAt: null, lastAttemptAt: null, circuitOpenUntil: null },
}

let weatherCache: { data: WeatherData; cachedAt: number } | null = null
let waterOpsCache: { data: WaterOpsData; cachedAt: number } | null = null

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
  syncHistoryPrototypeControls(mode)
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

function syncHistoryPrototypeControls(mode: BaseMapMode) {
  const isHistoryMode = mode === 'satellite-history'
  imageryDateControl.hidden = !isHistoryMode
  imageryDate.disabled = !isHistoryMode

  if (!isHistoryMode) {
    imageryStatus.textContent = 'Satellite history is prototype-only and hidden unless that basemap is selected.'
  }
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

function ensureArmReferenceOverlayLayer() {
  if (!map.getSource(ARM_REFERENCE_SOURCE_ID)) {
    map.addSource(ARM_REFERENCE_SOURCE_ID, {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [],
      },
    })
  }

  if (!map.getLayer(ARM_REFERENCE_FILL_LAYER_ID)) {
    map.addLayer({
      id: ARM_REFERENCE_FILL_LAYER_ID,
      type: 'fill',
      source: ARM_REFERENCE_SOURCE_ID,
      layout: { visibility: 'none' },
      paint: {
        'fill-color': ['coalesce', ['get', 'color'], '#6f89ff'],
        'fill-opacity': ['coalesce', ['get', 'opacity'], 0.22],
      },
    })
  }

  if (!map.getLayer(ARM_REFERENCE_LINE_LAYER_ID)) {
    map.addLayer({
      id: ARM_REFERENCE_LINE_LAYER_ID,
      type: 'line',
      source: ARM_REFERENCE_SOURCE_ID,
      layout: { visibility: 'none' },
      paint: {
        'line-color': ['coalesce', ['get', 'color'], '#aab7ff'],
        'line-opacity': 0.72,
        'line-width': 1.5,
      },
    })
  }

  if (!map.getLayer(ARM_REFERENCE_HALO_LAYER_ID)) {
    map.addLayer({
      id: ARM_REFERENCE_HALO_LAYER_ID,
      type: 'circle',
      source: ARM_REFERENCE_SOURCE_ID,
      layout: { visibility: 'none' },
      paint: {
        'circle-color': '#6f89ff',
        'circle-opacity': 0.18,
        'circle-blur': 0.35,
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['zoom'],
          7, 24,
          9, 42,
          11, 64,
          13, 88,
        ],
      },
    })
  }

  if (!map.getLayer(ARM_REFERENCE_CORE_LAYER_ID)) {
    map.addLayer({
      id: ARM_REFERENCE_CORE_LAYER_ID,
      type: 'circle',
      source: ARM_REFERENCE_SOURCE_ID,
      layout: { visibility: 'none' },
      paint: {
        'circle-color': '#95a7ff',
        'circle-opacity': 0.36,
        'circle-stroke-color': '#cdd6ff',
        'circle-stroke-width': 1.2,
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['zoom'],
          7, 7,
          9, 10,
          11, 13,
          13, 16,
        ],
      },
    })
  }
}

function setArmReferenceOverlayVisibility(enabled: boolean) {
  const visibility = enabled ? 'visible' : 'none'
  const usePolygonOverlay = activeLake.id === 'lake-of-the-ozarks'
  const pointVisibility = enabled && !usePolygonOverlay ? 'visible' : 'none'
  if (map.getLayer(ARM_REFERENCE_FILL_LAYER_ID)) {
    map.setLayoutProperty(ARM_REFERENCE_FILL_LAYER_ID, 'visibility', visibility)
  }
  if (map.getLayer(ARM_REFERENCE_LINE_LAYER_ID)) {
    map.setLayoutProperty(ARM_REFERENCE_LINE_LAYER_ID, 'visibility', visibility)
  }
  if (map.getLayer(ARM_REFERENCE_HALO_LAYER_ID)) {
    map.setLayoutProperty(ARM_REFERENCE_HALO_LAYER_ID, 'visibility', pointVisibility)
  }
  if (map.getLayer(ARM_REFERENCE_CORE_LAYER_ID)) {
    map.setLayoutProperty(ARM_REFERENCE_CORE_LAYER_ID, 'visibility', pointVisibility)
  }
}

function setArmReferenceOverlayData() {
  const source = map.getSource(ARM_REFERENCE_SOURCE_ID) as maplibregl.GeoJSONSource | undefined
  if (!source) {
    return
  }

  if (activeLake.id === 'lake-of-the-ozarks') {
    source.setData(lakeOfTheOzarksMajorArmsOverlay as any)
    return
  }

  const features = (activeLake.majorArms ?? []).map((arm) => ({
    type: 'Feature' as const,
    geometry: {
      type: 'Point' as const,
      coordinates: [arm.lon, arm.lat],
    },
    properties: {
      name: arm.name,
    },
  }))

  source.setData({
    type: 'FeatureCollection',
    features,
  })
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

function accessPoiFromElement(element: AccessPoiElement): AccessPoi | null {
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

function getCuratedAccessPois(): AccessPoi[] {
  return activeLake.accessPoints
    .filter((point) => point.type === 'marina' || point.type === 'ramp' || point.type === 'resort')
    .map((point) => ({
      id: `curated/${activeLake.id}/${point.type}/${point.name}`,
      name: point.name,
      type: point.type === 'marina' || point.type === 'ramp' || point.type === 'resort' ? point.type : 'ramp',
      lat: point.lat,
      lon: point.lon,
      details: point.note,
    }))
}

function renderAccessPois() {
  const accessState = providerStateLabel(providerRuntime['access-poi'].state)

  if (!accessToggle.checked) {
    clearAccessMarkers()
    accessStatus.textContent = `Access overlay disabled. Provider state: ${accessState}.`
    return
  }

  if (!accessPois.length) {
    if (accessMarkers.size > 0) {
      accessStatus.textContent = `No new access points found in the current view; keeping last visible points. Provider state: ${accessState}.`
      return
    }

    accessStatus.textContent = `No resorts, marinas, or ramps found in the current view. Provider state: ${accessState}.`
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

  accessStatus.textContent = `Showing ${accessPois.length} access points from OpenStreetMap. Provider state: ${accessState}.`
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
    providerRuntime['access-poi'].state = 'idle'
    renderAccessPois()
    return
  }

  const blockedReason = circuitGuard('access-poi')
  if (blockedReason) {
    accessStatus.textContent = `Access service paused: ${blockedReason}`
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
  markProviderLoading('access-poi')
  accessStatus.textContent = 'Loading access points...'

  try {
    const elements = await runProviderWithPolicy('access-poi', (signal) =>
      providerAdapters.accessPoi.getPoisForBbox(getMapBBox(), signal),
    )

    const pois = (elements as AccessPoiElement[])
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
    markProviderSuccess('access-poi')
    renderAccessPois()
  } catch (error) {
    if (token !== accessRequestToken) {
      return
    }
    if (accessPois.length || accessMarkers.size) {
      markProviderStale('access-poi', `Provider error: ${(error as Error).message}. Showing cached markers.`)
      accessStatus.textContent = `Access service busy; showing cached points from the last successful load.`
      renderAccessPois()
      return
    }

    const curatedPois = getCuratedAccessPois()
    if (curatedPois.length) {
      accessPois = curatedPois
      markProviderStale('access-poi', `Provider error: ${(error as Error).message}. Showing curated lake-profile access points.`)
      renderAccessPois()
      accessStatus.textContent =
        `Live access service unavailable; showing ${curatedPois.length} curated lake-profile access points instead.`
      return
    }

    accessPois = []
    markProviderFailure('access-poi', (error as Error).message)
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
  markProviderLoading('contour-geojson')
  contourStatus.textContent = 'Loading contour GeoJSON...'
  try {
    const data = await runProviderWithPolicy('contour-geojson', (signal) =>
      providerAdapters.contour.loadGeoJson(urlValue, signal),
    ) as GeoJsonFeatureCollection
    const source = map.getSource(CONTOUR_SOURCE_ID) as maplibregl.GeoJSONSource | undefined
    if (!source || !data || data.type !== 'FeatureCollection' || !Array.isArray(data.features)) {
      throw new Error('Not a valid GeoJSON FeatureCollection')
    }

    const contourCount = data.features.filter((feature: any) => {
      const geomType = feature?.geometry?.type
      return geomType === 'LineString' || geomType === 'MultiLineString'
    }).length

    source.setData(data)
    contourToggle.disabled = false
    contourToggle.checked = true
    setContourVisibility(true)
    contourStatus.textContent = `Loaded ${contourCount} contour line features.`
  } catch (error) {
    contourStatus.textContent = `Unable to load contours: ${(error as Error).message}`
  }
}

async function fetchDepthMetersAt(lat: number, lon: number, zoom: number): Promise<number | null> {
  try {
    return await runProviderWithPolicy('depth-sample', (signal) =>
      providerAdapters.depth.sampleDepthMeters(lat, lon, zoom, signal),
    )
  } catch {
    return null
  }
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
  markers.get(newSpot.id)?.togglePopup()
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

function providerLabel(provider: ProviderKey): string {
  if (provider === 'weather') return 'Weather API'
  if (provider === 'water-ops') return 'USGS water ops'
  if (provider === 'access-poi') return 'Access POI service'
  if (provider === 'contour-geojson') return 'Contour source'
  return 'Depth sample service'
}

function providerStateTone(state: ProviderRuntimeState): 'calm' | 'moderate' | 'strong' | 'unknown' {
  if (state === 'fresh') return 'calm'
  if (state === 'loading' || state === 'stale') return 'moderate'
  if (state === 'unavailable' || state === 'circuit-open') return 'strong'
  return 'unknown'
}

function providerStateLabel(state: ProviderRuntimeState): string {
  if (state === 'fresh') return 'Fresh'
  if (state === 'loading') return 'Loading'
  if (state === 'stale') return 'Stale fallback'
  if (state === 'unavailable') return 'Unavailable'
  if (state === 'circuit-open') return 'Circuit open'
  return 'Idle'
}

function providerEvent(provider: ProviderKey, event: string, detail?: string) {
  console.info('[provider-event]', {
    provider,
    event,
    detail: detail ?? null,
    at: new Date().toISOString(),
  })
}

function providerStateLine(provider: ProviderKey, customDetail?: string): string {
  const runtime = providerRuntime[provider]
  const label = providerStateLabel(runtime.state)
  const detail = customDetail ?? runtime.lastError ?? (runtime.lastSuccessAt
    ? `Last success ${new Date(runtime.lastSuccessAt).toLocaleTimeString()}`
    : 'No successful response yet')

  return `<div class="water-ops-meta"><span class="pill ${providerStateTone(runtime.state)}">${providerLabel(provider)}: ${label}</span><span class="muted">${detail}</span></div>`
}

function markProviderLoading(provider: ProviderKey) {
  const runtime = providerRuntime[provider]
  runtime.state = 'loading'
  runtime.lastAttemptAt = Date.now()
  providerEvent(provider, 'request-start')
}

function markProviderSuccess(provider: ProviderKey) {
  const runtime = providerRuntime[provider]
  runtime.state = 'fresh'
  runtime.consecutiveFailures = 0
  runtime.lastError = null
  runtime.lastSuccessAt = Date.now()
  runtime.circuitOpenUntil = null
  providerEvent(provider, 'request-success')
}

function markProviderStale(provider: ProviderKey, reason: string) {
  const runtime = providerRuntime[provider]
  runtime.state = 'stale'
  runtime.lastError = reason
  providerEvent(provider, 'stale-fallback', reason)
}

function markProviderFailure(provider: ProviderKey, message: string) {
  const runtime = providerRuntime[provider]
  const policy = providerPolicies[provider]
  runtime.consecutiveFailures += 1
  runtime.lastError = message
  runtime.state = 'unavailable'

  if (runtime.consecutiveFailures >= policy.failureThreshold) {
    runtime.state = 'circuit-open'
    runtime.circuitOpenUntil = Date.now() + policy.circuitOpenMs
    providerEvent(provider, 'circuit-open', message)
    return
  }

  providerEvent(provider, 'request-failure', message)
}

function circuitGuard(provider: ProviderKey): string | null {
  const runtime = providerRuntime[provider]
  if (!runtime.circuitOpenUntil) {
    return null
  }

  if (Date.now() >= runtime.circuitOpenUntil) {
    runtime.circuitOpenUntil = null
    runtime.state = 'idle'
    providerEvent(provider, 'circuit-reset')
    return null
  }

  const seconds = Math.max(1, Math.ceil((runtime.circuitOpenUntil - Date.now()) / 1000))
  const message = `Temporarily paused after repeated failures. Retry in ~${seconds}s.`
  runtime.lastError = message
  runtime.state = 'circuit-open'
  return message
}

async function runProviderWithPolicy<T>(provider: ProviderKey, operation: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const blockedReason = circuitGuard(provider)
  if (blockedReason) {
    throw new Error(blockedReason)
  }

  const policy = providerPolicies[provider]
  let lastError = 'Unknown provider error'
  markProviderLoading(provider)

  for (let attempt = 0; attempt <= policy.retries; attempt += 1) {
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), policy.timeoutMs)

    try {
      const result = await operation(controller.signal)
      markProviderSuccess(provider)
      return result
    } catch (error) {
      lastError = (error as Error).name === 'AbortError'
        ? `Timed out after ${policy.timeoutMs}ms`
        : (error as Error).message

      if (attempt < policy.retries) {
        providerEvent(provider, 'retrying', `attempt ${attempt + 1} failed: ${lastError}`)
      }
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  markProviderFailure(provider, lastError)
  throw new Error(lastError)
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

function renderWaterOps(data: WaterOpsData, detail?: string) {
  const pull = classifyPullState(data.streamflowCfs)
  const observedLabel = data.observedAtIso
    ? new Date(data.observedAtIso).toLocaleString()
    : 'N/A'

  waterOpsElement.innerHTML = `
    ${providerStateLine('water-ops', detail)}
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

function getTopicMapDataStatus(topic: LakeDetailTopic): { available: boolean; label: string; detail: string } {
  if (topic.mapFocus === 'access') {
    const profileAccessCount = activeLake.accessPoints.filter((point) => point.type === 'ramp').length
    return {
      available: true,
      label: activeTopicFocus === 'access' ? 'Map on' : 'Map available',
      detail: `${profileAccessCount} curated boat-ramp reference points in this lake profile.`,
    }
  }

  if (topic.mapFocus === 'resort') {
    const resortCount = activeLake.accessPoints.filter((point) => point.type === 'resort' || point.type === 'marina').length
    return {
      available: true,
      label: activeTopicFocus === 'resort' ? 'Map on' : 'Map available',
      detail: resortCount > 0
        ? `${resortCount} curated resort or marina references in this lake profile.`
        : 'No curated resort or marina references yet. Research and add verified coordinates.',
    }
  }

  if (topic.mapFocus === 'hotspot') {
    const candidates = hotspotResearchQueueByLakeId[activeLake.id] ?? []
    const backlogSources = hotspotResearchSourceBacklog[activeLake.id] ?? []

    return {
      available: true,
      label: activeTopicFocus === 'hotspot' ? 'Research active' : candidates.length > 0 ? 'Candidates queued' : 'Research needed',
      detail: candidates.length > 0
        ? `${candidates.length} source-attributed hotspot candidates are queued for verification.`
        : `${backlogSources.length} source feeds are tracked, but no verified hotspot coordinates are queued yet.`,
    }
  }

  if (topic.mapFocus === 'mile-marker') {
    const count = activeLake.mileMarkers?.length ?? 0
    if (count > 0) {
      return {
        available: true,
        label: activeTopicFocus === 'mile-marker' ? 'Map on' : 'Map available',
        detail: `${count} curated mile-marker reference points are available for this lake profile.`,
      }
    }
  }

  if (topic.mapFocus === 'arm') {
    const count = activeLake.majorArms?.length ?? 0
    if (count > 0) {
      return {
        available: true,
        label: activeTopicFocus === 'arm' ? 'Map on' : 'Map available',
        detail: `${count} curated major-arm reference points are available for this lake profile.`,
      }
    }
  }

  const missingDataByFocus: Partial<Record<LakeDetailMapFocus, string>> = {
    'mile-marker': 'Needs a verified lake mile-marker coordinate dataset.',
    arm: 'Needs verified named-arm polygon or centerline geometry.',
    hotspot: 'Needs source-attributed fishing-cove coordinates and evidence.',
    cove: 'Needs source-attributed fishing-cove coordinates and evidence.',
    traffic: 'Needs measured or source-attributed boat-traffic observations by location and time.',
    shoreline: 'Needs verified public shoreline, beach, or bank-fishing access coordinates.',
    wind: 'Needs spatial wind observations or a validated lake wind-exposure model; one weather point is not enough.',
    structure: 'Needs verified structure coordinates or contour-derived features.',
    zone: 'Needs verified zone geometry.',
    marker: 'Needs verified marker coordinates.',
  }

  return {
    available: false,
    label: 'Map data needed',
    detail: topic.mapFocus ? missingDataByFocus[topic.mapFocus] ?? 'No verified map dataset is connected.' : 'No map behavior is defined.',
  }
}

function renderLakeProfile() {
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
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Lake detail topics</span>
      <ul class="lake-profile-list lake-profile-topic-list">
        ${(activeLake.detailTopics ?? []).map((topic) => {
          const mapStatus = getTopicMapDataStatus(topic)
          const isActive = activeTopicFocus === topic.mapFocus
          const canToggle = Boolean(topic.mapFocus)
          return `<li class="lake-detail-topic${isActive ? ' is-map-active' : ''}${mapStatus.available ? '' : ' is-map-unavailable'}">
          <button type="button" class="lake-detail-topic-button" data-lake-topic-focus="${topic.mapFocus ?? ''}" ${canToggle ? '' : 'disabled'} aria-pressed="${isActive}" aria-label="${isActive ? 'Remove' : 'Show'} ${topic.label} on map">
            <div class="lake-detail-topic-head">
              <strong>${topic.label}</strong>
              <span class="spot-type-badge lake-detail-focus">${mapStatus.label}</span>
            </div>
            <p>${topic.answer}</p>
            <p class="lake-detail-map-status">${mapStatus.detail}</p>
          </button>
        </li>`
        }).join('') || '<li>No lake detail topics recorded yet.</li>'}
      </ul>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Historical fishing tips</span>
      <ul class="lake-profile-list">
        ${(activeLake.historicalFishingTips ?? []).map((tip) => `<li>${tip}</li>`).join('') || '<li>No historical fishing tips recorded yet.</li>'}
      </ul>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Key zones</span>
      <ul class="lake-profile-list">
        ${activeLake.zones.map((zone) => `<li><strong>${zone.name}:</strong> ${zone.description}</li>`).join('')}
      </ul>
    </div>

    <div class="lake-profile-block">
      <span class="lake-profile-label">Seasonal notes</span>
      <ul class="lake-profile-list">
        ${activeLake.seasonalNotes.map((note) => `<li>${note}</li>`).join('')}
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
    waterOpsElement.innerHTML = `${providerStateLine('water-ops', 'Not configured for this lake yet.')}<p class="muted">Water operations are not configured yet for this lake.</p>`
    return
  }

  markProviderLoading('water-ops')
  waterOpsElement.innerHTML = `${providerStateLine('water-ops', 'Fetching latest USGS readings...')}<p>Loading water operations...</p>`

  try {
    const series = await runProviderWithPolicy('water-ops', (signal) =>
      providerAdapters.waterOps.getSeries(usgsSiteId, signal),
    )

    const flowSeries = series.find((entry: WaterOpsSeries) => entry.code === '00060')
    const gageSeries = series.find((entry: WaterOpsSeries) => entry.code === '00065')

    const flowValues = extractLatestAndFirst(flowSeries?.values ?? [])
    const gageValues = extractLatestAndFirst(gageSeries?.values ?? [])

    const waterOps: WaterOpsData = {
      gageHeightFt: gageValues?.latest ?? null,
      gageTrend24hFt: gageValues ? gageValues.latest - gageValues.first : null,
      streamflowCfs: flowValues?.latest ?? null,
      streamflowTrend24hCfs: flowValues ? flowValues.latest - flowValues.first : null,
      observedAtIso: gageValues?.observedAtIso ?? flowValues?.observedAtIso ?? null,
    }

    waterOpsCache = { data: waterOps, cachedAt: Date.now() }
    renderWaterOps(waterOps)
  } catch (error) {
    const message = (error as Error).message
    const staleTtlMs = providerPolicies['water-ops'].staleTtlMs
    if (waterOpsCache && Date.now() - waterOpsCache.cachedAt <= staleTtlMs) {
      markProviderStale('water-ops', `${message}. Showing cached water data.`)
      renderWaterOps(waterOpsCache.data, `Using cached data after provider error: ${message}`)
      return
    }

    waterOpsElement.innerHTML = `${providerStateLine('water-ops')}<p class="error">Unable to load water operations: ${message}</p>`
  }
}

async function refreshIntelData() {
  await Promise.all([fetchWeatherForCenter(), fetchWaterOperations()])
}

async function fetchWeatherForCenter() {
  const center = map.getCenter()
  markProviderLoading('weather')
  weatherElement.innerHTML = `${providerStateLine('weather', 'Fetching latest weather...')}<p>Loading weather...</p>`

  try {
    const weather = await runProviderWithPolicy('weather', (signal) =>
      providerAdapters.weather.getCurrentWeather(center.lat, center.lng, signal),
    )

    weatherCache = { data: weather, cachedAt: Date.now() }

    const tempF = weather.tempC !== null ? cToF(weather.tempC) : null
    const windMph = weather.windKmh !== null ? kmhToMph(weather.windKmh) : null
    const precipIn = weather.precipitationMm !== null ? mmToIn(weather.precipitationMm) : null

    weatherElement.innerHTML = `
      ${providerStateLine('weather')}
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
    const message = (error as Error).message
    const staleTtlMs = providerPolicies.weather.staleTtlMs
    if (weatherCache && Date.now() - weatherCache.cachedAt <= staleTtlMs) {
      markProviderStale('weather', `${message}. Showing cached weather data.`)
      const weather = weatherCache.data
      const tempF = weather.tempC !== null ? cToF(weather.tempC) : null
      const windMph = weather.windKmh !== null ? kmhToMph(weather.windKmh) : null
      const precipIn = weather.precipitationMm !== null ? mmToIn(weather.precipitationMm) : null

      weatherElement.innerHTML = `
        ${providerStateLine('weather', `Using cached data after provider error: ${message}`)}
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
      return
    }

    weatherElement.innerHTML = `${providerStateLine('weather')}<p class="error">Unable to load weather: ${message}</p>`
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
  const selectedMode = basemapSelect.value as BaseMapMode
  if (currentExperienceTrack === 'stable' && selectedMode === 'satellite-history') {
    basemapSelect.value = 'satellite'
    setBaseMap('satellite')
    return
  }
  setBaseMap(selectedMode)
})

experienceTrackToggle.addEventListener('click', () => {
  const nextTrack: ExperienceTrack = currentExperienceTrack === 'stable' ? 'beta' : 'stable'
  applyExperienceTrack(nextTrack)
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
  if (depthLabelsToggle.disabled) {
    depthStatus.textContent = 'Sampled depth labels remain disabled for inland lakes because current source coverage is mostly ocean/coastal.'
    return
  }
  setDepthLabelsVisibility(depthLabelsToggle.checked)
  if (depthLabelsToggle.checked) {
    void refreshDepthLabels()
  }
})

contourToggle.addEventListener('change', () => {
  if (contourToggle.disabled) {
    contourStatus.textContent = 'Load a verified inland contour GeoJSON dataset before enabling this overlay.'
    return
  }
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
  depthLabelsToggle.checked = false
  depthLabelsToggle.disabled = true
  contourToggle.checked = false
  contourToggle.disabled = true
  renderLakeSwitcher()
  setEnabledCarouselPanes(activeLake.enabledCarouselPanes ?? [...defaultCarouselPaneOrder])
  addBaseMaps()
  applyExperienceTrack('stable')
  addDepthOverlay()
  ensureDepthLabelsLayer()
  ensureContourLayer()
  ensureArmReferenceOverlayLayer()
  setDepthLabelsVisibility(depthLabelsToggle.checked)
  setDepthVisibility(depthToggle.checked)
  setContourVisibility(contourToggle.checked)
  setArmReferenceOverlayVisibility(false)
  updateCenterReadout()
  void refreshDepthLabels()
  renderSpots()
  renderLakeProfile()
  if (accessToggle.checked) {
    scheduleFetchAccessPois()
  }
  void refreshIntelData()
})
