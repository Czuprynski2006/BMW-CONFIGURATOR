# BMW M4 Konfigurator - Dokumentacja Implementacji

## 📋 Spis Treści
1. [Architektura](#architektura)
2. [Moduły](#moduły)
3. [Przepływ Danych](#przepływ-danych)
4. [Stan i Historia](#stan-i-historia)
5. [3D Viewer](#3d-viewer)
6. [UI Manager](#ui-manager)
7. [Rozszerzanie](#rozszerzanie)

---

## Architektura

### Warstwy Aplikacji

```
┌─────────────────────────────────┐
│      index.html (DOM)           │  Prezentacja
├─────────────────────────────────┤
│    ui.js (UIManager)            │  Logika UI
│    viewer.js (BMW3DViewer)      │  Renderowanie 3D
├─────────────────────────────────┤
│    state.js (StateManager)      │  Business Logic
├─────────────────────────────────┤
│    config.js (Baza Danych)      │  Dane
└─────────────────────────────────┘
```

### Model Observer Pattern

```
config.js (DATA)
      ↓
state.js (Observer Notifier)
      ↓
UI listeners → ui.js → DOM updates
3D listeners → viewer.js → 3D updates
```

---

## Moduły

### 1️⃣ config.js (11 KB)

**Rola**: Centralna baza danych wszystkich opcji konfiguracji

**Eksporty**:
- `VERSIONS` - 4 wersje pojazdu (Standard, Competition, CS, GTS)
- `LCI_VERSIONS` - Pre-LCI (2014-2019) vs LCI (2020+)
- `PAINT_COLORS` - 10 kolorów (OEM + custom)
- `WHEELS` - 3 komplety felg z danymi technicznymi
- `SUSPENSION` - 4 rodzaje zawieszenia
- `BRAKES` - 3 rodzaje hamulców
- `BODY_KITS` - 8 typów body kitów
- `CARBON_PARTS` - 6 elementów karbonowych
- `INTERIOR` - 4 warianty wnętrza
- `HEADLIGHTS` - 3 rodzaje reflektorów
- `TAIL_LIGHTS` - 3 rodzaje lamp tylnych
- `WINDOW_TINT` - 5 poziomów przyciemnienia
- `ENGINE_TUNING` - 4 stagi (Stock, 1, 2, 3)
- `EXHAUST_SYSTEMS` - 4 systemy wydechowe
- `PRESETS` - 5 gotowych konfiguracji

**Struktura Obiektu**:
```javascript
{
  name: "Nazwa opcji",
  price: 15000,
  desc: "Opis",
  // Opcjonalne pola zależne od typu
  horsepower: 50,      // ENGINE_TUNING
  torque: 60,          // ENGINE_TUNING
  weight: 650,         // WHEELS, CARBON_PARTS
  size: '20"',         // WHEELS
  offset: 'ET 30'      // WHEELS
}
```

---

### 2️⃣ state.js (7 KB)

**Rola**: Zarządzanie stanem aplikacji i historią

**Singleton Export**: `export default new StateManager()`

**Interfejs Publiczny**:

#### Getters
```javascript
getState()           // Zwraca aktualny stan
getTotalPrice()      // Kalkuluje i zwraca całkowitą cenę
getPerformanceStats() // {horsepower, torque, acceleration, topSpeed}
getTotalWeight()     // Masa uwzględniając opcje
```

#### Setters (Listeners subscribe automatycznie)
```javascript
setState(newState)       // Merge state z history
updatePaint(paint)       // Zmień lakier
updateWheels(wheels)     // Zmień felgi
updateSuspension(susp)   // Zmień zawieszenie
toggleBodyKit(kit)       // Dodaj/usuń body kit
toggleCarbonPart(part)   // Dodaj/usuń element węglowy
updateEngineStage(stage) // Zmień stage'a tuningu
updateExhaust(exhaust)   // Zmień system wydechowy
```

#### Historia (Undo/Redo)
```javascript
saveToHistory()   // Zapisz snapshot
undo()           // Cofnij (-1)
redo()           // Ponów (+1)
canUndo()        // Czy można cofnąć?
canRedo()        // Czy można ponowić?
```

#### Config
```javascript
exportConfiguration() // JSON konfiguracji
importConfiguration(config) // Załaduj JSON
```

#### Observer Pattern
```javascript
subscribe(callback)   // callback(state) on change
// Zwraca unsubscribe function
```

**Kalkulacje**:

```javascript
// Cena (addytywna)
price = VERSIONS[version].price + 
        paint.price + 
        wheels.price + 
        suspension.price + 
        ... + 
        sum(bodyKits.price) + 
        sum(carbonParts.price)

// Moc
horsepower = version.hp + 
             engineTuning.hp + 
             (exhaustSystem.bonus if stage > 0 ? 10 : 0)

// Przyspieszenie 0-100
accel = 2.5 + (500 / horsepower) // min 2.5s

// Prędkość max
topSpeed = 300 + ((horsepower - 430) / 10)

// Masa
weight = 1700 - 
         (stock_wheels.weight - selected_wheels.weight) -
         sum(carbonParts.weightSaved)
```

**Historia**:
- Stack-based: `history[]` + `historyIndex`
- Limit: 50 pozycji (pop oldest jeśli przekroczone)
- Deep clone każdego snapshot'u

---

### 3️⃣ viewer.js (6 KB)

**Rola**: Three.js rendering engine i animacje 3D

**Export**: `export default class BMW3DViewer`

**Konstruktor**:
```javascript
new BMW3DViewer(canvasElement)
```

**Interfejs Publiczny**:

#### Ładowanie Modelu
```javascript
async loadModel(file = null)  // Zaladuj GLB z pliku lub default
// Zwraca boolean success
```

#### Materiale i Kolory
```javascript
updatePaint(hexColor)  // np. "#d41420"
// Zmienia color property wszystkich paintMaterials
```

#### Kontrole Widoku
```javascript
resetView()           // Reset kamery do domyślnej pozycji
toggleAutoRotate(state) // true/false
takeScreenshot()      // Zwraca DataURL PNG
```

#### Animacje (Planned)
```javascript
toggleDoors(open)     // Animacja otwierania drzwi
toggleHood(open)      // Animacja maski
toggleTrunk(open)     // Animacja bagażnika
toggleLights(on)      // Animacja świateł
```

#### Utylity
```javascript
dispose()             // Cleanup WebGL resources
animate()             // Animation loop (auto-called)
```

**Inicjalizacja**:
1. Renderer (WebGL) - 2x pixel ratio, SRGB color space
2. Scene (Three.js) - Dark background, environment lighting
3. Camera (Perspective 42°) - Pozycja: (6, 3, 6)
4. Controls (OrbitControls) - Mouse + damping
5. Lighting - Hemisphere + Directional

**Model Loading**:
1. GLTFLoader parsuje GLB
2. Automatyczna skalacja (4.8 / max dimension)
3. Centrowanie modelu w (0,0,0)
4. Traversal dla znalezienia paint materiałów
5. Camera positioning na basezie rozmiaru modelu

**Paint Materials Detection**:
```javascript
// Szukane nazwy:
- Nazwa === 'ARm4_main'
- Nazwa match: /paint|lakier|body/i
```

---

### 4️⃣ ui.js (18 KB)

**Rola**: DOM manipulation i event handling

**Export**: `export default class UIManager`

**Konstruktor**:
```javascript
new UIManager(stateManager, viewer)
// Auto-calls init()
```

**Inicjalizacja (init)**:
1. `setupVersions()` - Versions grid
2. `setupPaint()` - Paint colors grid + custom
3. `setupWheels()` - Wheels + suspension
4. `setupChassis()` - Brakes, tint, lights
5. `setupBody()` - Body kits + carbon
6. `setupTuning()` - Engine stages + exhaust
7. `setupInterior()` - Interior options
8. `setupPresets()` - Preset cards
9. `setupTabNavigation()` - Tab switching
10. `setupViewportControls()` - 3D controls
11. `setupPriceDisplay()` - Price listeners
12. `setupModals()` - Modal handlers
13. `setupKeyboardShortcuts()` - Ctrl+Z, Esc, etc.

**Setup Methods Pattern**:
```javascript
setupPaint() {
  CONFIG.PAINT_COLORS.forEach(paint => {
    const element = this.createOptionElement(
      paint.name,
      paint.desc,
      `${paint.price}zł`,
      active,
      () => {
        this.state.updatePaint(paint);
        this.updatePrice();
      }
    );
    // Append to container
  });
}
```

**createOptionElement Helper**:
```javascript
createOptionElement(
  name,        // "M Performance 19\""
  desc,        // "Koła sportowe"
  price,       // "+12000 zł"
  selected,    // boolean
  onClick      // callback
) → HTMLDivElement
```

**Metody Pomocnicze**:

```javascript
updatePrice()              // Zaktualizuj display ceny
updatePerformanceStats()   // Zaktualizuj HP/Nm/0-100/topSpeed
refreshAllUI()            // Przeładuj wszystkie siatki
showMessage(text)         // Toast notification
updateVersionUI()         // Specialny handler dla wersji
```

**Modały**:

```javascript
showSummaryModal()   // Pokaż podsumowanie
showComparisonModal() // Pokaż porównanie Before/After
```

**Obsługa Plików**:

```javascript
saveConfiguration()  // Export JSON
loadConfiguration()  // Import JSON
downloadJSON()       // Trigger download
exportPDF()          // Stub (PDF export)
copySummaryLink()    // URL with base64 config
takeScreenshot()     // Delegate to viewer
```

**Keyboard Shortcuts**:
```
Ctrl+Z → Undo
Ctrl+Y → Redo
Esc    → Zamknij modały
```

---

### 5️⃣ app.js (3 KB)

**Rola**: Main application controller i initialization

**Klasa**: `BMWConfigurator`

**Inicjalizacja**:
```javascript
// 1. Create instances
this.stateManager = StateManager
this.viewer = new BMW3DViewer(canvas)
this.uiManager = new UIManager(state, viewer)

// 2. Subscribe to changes
state.subscribe((state) => onStateChange(state))

// 3. Load model
viewer.loadModel()

// 4. Setup file input handlers
document.getElementById('configFile').onchange = ...
document.getElementById('modelFile').onchange = ...

// 5. Load from URL if exists
loadConfigurationFromURL()

// 6. Initial price/stats update
uiManager.updatePrice()
uiManager.updatePerformanceStats()
```

**State Change Listener**:
```javascript
onStateChange(state) {
  // Update 3D paint if changed
  if (state.paint) {
    viewer.updatePaint(state.paint.hex)
  }
  // Could add: wheel updates, suspension, etc
}
```

**File Handling**:
```javascript
// config file (JSON)
loadConfiguration(event) {
  const file = event.target.files[0]
  const config = JSON.parse(fileContent)
  state.importConfiguration(config)
  uiManager.refreshAllUI()
}

// model file (GLB)
loadCustomModel(event) {
  const file = event.target.files[0]
  viewer.loadModel(file)
}
```

**URL Configuration**:
```javascript
// Share link: http://...?config=eyJ2ZXJz...
const params = new URLSearchParams(location.search)
const configData = params.get('config')
const config = JSON.parse(atob(configData))
state.importConfiguration(config)
```

---

## Przepływ Danych

### Inicjalizacja
```
index.html loads app.js
    ↓
BMWConfigurator created
    ↓
Viewer.loadModel() → model appears
UIManager.setup*() → grids created
state.subscribe() → listeners registered
    ↓
App ready
```

### Interakcja Użytkownika
```
User clicks paint option
    ↓
UIManager onClick handler
    ↓
state.updatePaint(paint)
    ↓
state.setState() saves history & notifies
    ↓
Listeners triggered:
  - viewer updates paint
  - ui updates price
  - ui updates stats
    ↓
UI reflects changes
```

### Undo/Redo
```
state.undo()
    ↓
Retrieve previous state from history
    ↓
state.setState() without saving new history entry
    ↓
Listeners update UI & 3D
```

---

## Stan i Historia

### Domyślny Stan
```javascript
{
  version: 'standard',
  lci: 'pre-lci',
  paint: PAINT_COLORS[0],
  wheels: WHEELS[0],
  suspension: SUSPENSION[0],
  brakes: BRAKES[0],
  bodyKits: Set(),
  carbonParts: Set(),
  interior: INTERIOR[0],
  headlights: HEADLIGHTS[0],
  tailLights: TAIL_LIGHTS[0],
  windowTint: WINDOW_TINT[0],
  engineTuning: ENGINE_TUNING[0],
  exhaustSystem: EXHAUST_SYSTEMS[0],
  customColor: null,
  doorsOpen: false,
  hoodOpen: false,
  trunkOpen: false,
  lightsOn: false,
  environment: 'studio',
  photographyMode: false
}
```

### Historia Implementation
```javascript
this.history = []        // Stack of snapshots
this.historyIndex = -1   // Current position

saveToHistory() {
  // Trim future if undo+new action
  if (historyIndex < history.length - 1) {
    history = history.slice(0, historyIndex + 1)
  }
  // Clone state deeply
  history.push(JSON.parse(JSON.stringify(state)))
  historyIndex++
  // Limit to 50
  if (history.length > 50) {
    history.shift()
  }
}

undo() {
  if (historyIndex > 0) {
    historyIndex--
    state = JSON.parse(JSON.stringify(history[historyIndex]))
    notifyListeners()
  }
}

redo() {
  if (historyIndex < history.length - 1) {
    historyIndex++
    state = JSON.parse(JSON.stringify(history[historyIndex]))
    notifyListeners()
  }
}
```

---

## 3D Viewer

### Rotation
```javascript
OrbitControls.autoRotate = true
OrbitControls.autoRotateSpeed = 1.2
```

### Zoom
```javascript
OrbitControls.minDistance = 2
OrbitControls.maxDistance = 40
```

### Paint Application
```javascript
mat.color.setHex("#d41420") // HEX string
// Applies to all paint materials
```

### Screenshot
```javascript
renderer.render(scene, camera)
canvas.toDataURL('image/png') // DataURL
// User downloads via <a> tag
```

---

## UI Manager

### Tab Navigation
```html
<!-- Button -->
<button class="tab-btn active" data-tab="paint">Paint</button>

<!-- Content -->
<div class="tab-content active" data-tab="paint">...</div>
```

```javascript
btn.onclick = () => {
  document.querySelectorAll('[data-tab="paint"]')
    .forEach(el => el.classList.add('active'))
}
```

### Options Grid
```html
<div class="options-grid" id="wheelsGrid"></div>
```

```javascript
// Dynamically populated
CONFIG.WHEELS.forEach(wheel => {
  const div = createOptionElement(...)
  grid.appendChild(div)
})
```

### Price Display
```html
<span id="totalPrice">650,000 zł</span>
```

```javascript
updatePrice() {
  const total = state.getTotalPrice()
  document.getElementById('totalPrice').textContent = 
    total.toLocaleString('pl-PL') + ' zł'
}
```

### Modals
```html
<div id="summaryModal" class="modal">...</div>
```

```javascript
showSummaryModal() {
  modal.classList.add('active')
  modal.classList.remove('active') // Close
}
```

---

## Rozszerzanie

### Dodanie Nowego Body Kit'u

1. **config.js**:
```javascript
export const BODY_KITS = [
  ...existing,
  {
    name: 'GTS Pro Bumper',
    desc: 'Aggressive front bumper',
    price: 8500,
    type: 'bumper'
  }
]
```

2. **ui.js setupBody()** - Automatyczne!

3. **viewer.js** - Jeśli wymaga 3D (skalowanie, offset):
```javascript
updateBodyKit(kit) {
  if (kit.name === 'GTS Pro Bumper') {
    // Apply 3D changes
    this.model.getObjectByName('bumper').scale.z = 1.1
  }
}
```

4. **state.js**:
```javascript
toggleBodyKit(kit) {
  if (this.state.bodyKits.has(kit)) {
    this.state.bodyKits.delete(kit)
  } else {
    this.state.bodyKits.add(kit)
  }
  this.saveToHistory()
  this.notifyListeners()
}
```

### Dodanie Nowego Środowiska

1. **config.js**: (optional - może być w viewer.js)
```javascript
export const ENVIRONMENTS = {
  'studio': { name: 'Studio', lighting: {...} },
  'neon': { name: 'Neon City', lighting: {...} }
}
```

2. **viewer.js**:
```javascript
setEnvironment(env) {
  if (env === 'neon') {
    this.scene.background = new THREE.Color(0x1a0033)
    // Adjust lighting
  }
}
```

3. **ui.js setupViewportControls()**:
```javascript
document.getElementById('environmentSelect').onchange = (e) => {
  this.viewer.setEnvironment(e.target.value)
  this.state.setState({ environment: e.target.value })
}
```

### Dodanie Nowego Keyboard Shortcut

**ui.js setupKeyboardShortcuts()**:
```javascript
document.addEventListener('keydown', (e) => {
  if (e.key === 'P' && e.ctrlKey) {
    this.uiManager.showPhotoMode()
  }
})
```

---

## Performance Optimization

### Lazy Loading
- Model ładuje się async (nie blokuje UI)
- Grids generują się on-demand

### Material Caching
- `paintMaterials` cache - nie traverse za każdym color change

### History Limit
- Maksymalnie 50 snapshots (memory efficient)

### Animation Loop
- requestAnimationFrame - 60 FPS native

### Image Compression
- Screenshot PNG export nie jest HD (maybe todo: 4K option)

---

## Testowanie

### Manual Tests
1. ✅ Każdy przycisk musi działać
2. ✅ Cena musi się zmieniać
3. ✅ Undo/Redo musi działać
4. ✅ Model musi się obracać
5. ✅ Kolory muszą się zmieniać

### Browser Compatibility
- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅

### Mobile Testing
- Touch rotate (pending OrbitControls update)
- Responsive layouts ✅

---

## Znane Limitacje

### Implementacja
- [ ] Door/Hood/Trunk animations (placeholder)
- [ ] Lights toggle animation (placeholder)
- [ ] Environment switching (UI ready, 3D pending)
- [ ] PDF export (UI ready, library pending)
- [ ] Wheel visualization (color only, geometry pending)

### Design
- UI nie pokazuje rzeczywiste 3D mesh zmian
- Body kits/carbon parts tylko zmieniają cenę
- Suspension height nie wpływa na wizualny model

---

**Autor**: Copilot SDK  
**Last Updated**: Grudzień 2026
