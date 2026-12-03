// ========== State Management System ==========
import * as CONFIG from './config.js';

class StateManager {
  constructor() {
    this.history = [];
    this.historyIndex = -1;
    this.listeners = new Set();
    this.state = this.getDefaultState();
    this.saveToHistory();
  }

  getDefaultState() {
    return {
      version: 'standard',
      lci: 'pre-lci',
      paint: CONFIG.PAINT_COLORS[0],
      wheels: CONFIG.WHEELS[0],
      suspension: CONFIG.SUSPENSION[0],
      brakes: CONFIG.BRAKES[0],
      bodyKits: new Set(),
      carbonParts: new Set(),
      interior: CONFIG.INTERIOR[0],
      headlights: CONFIG.HEADLIGHTS[0],
      tailLights: CONFIG.TAIL_LIGHTS[0],
      windowTint: CONFIG.WINDOW_TINT[0],
      engineTuning: CONFIG.ENGINE_TUNING[0],
      exhaustSystem: CONFIG.EXHAUST_SYSTEMS[0],
      customColor: null,
      doorsOpen: false,
      hoodOpen: false,
      trunkOpen: false,
      lightsOn: false,
      environment: 'studio',
      photographyMode: false,
    };
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.saveToHistory();
    this.notifyListeners();
  }

  updatePaint(paint) {
    this.setState({ paint });
  }

  updateWheels(wheels) {
    this.setState({ wheels });
  }

  updateSuspension(suspension) {
    this.setState({ suspension });
  }

  updateBrakes(brakes) {
    this.setState({ brakes });
  }

  toggleBodyKit(kit) {
    const next = new Set(this.state.bodyKits);
    const existing = [...next].find(item => item.name === kit.name);
    if (existing) next.delete(existing); else next.add(kit);
    this.setState({ bodyKits: next });
  }

  toggleCarbonPart(part) {
    const next = new Set(this.state.carbonParts);
    const existing = [...next].find(item => item.name === part.name);
    if (existing) next.delete(existing); else next.add(part);
    this.setState({ carbonParts: next });
  }

  updateEngineStage(stage) {
    this.setState({ engineTuning: stage });
  }

  updateExhaust(exhaust) {
    this.setState({ exhaustSystem: exhaust });
  }

  toggleDoors(open = null) {
    this.setState({ doorsOpen: open !== null ? open : !this.state.doorsOpen });
  }

  toggleHood(open = null) {
    this.setState({ hoodOpen: open !== null ? open : !this.state.hoodOpen });
  }

  toggleTrunk(open = null) {
    this.setState({ trunkOpen: open !== null ? open : !this.state.trunkOpen });
  }

  toggleLights(on = null) {
    this.setState({ lightsOn: on !== null ? on : !this.state.lightsOn });
  }

  applyPreset(preset) {
    this.setState({
      version: preset.config.version,
      lci: preset.config.lci,
      paint: CONFIG.PAINT_COLORS.find(p => p.hex === preset.config.paint.hex) || CONFIG.PAINT_COLORS[0],
      wheels: CONFIG.WHEELS[preset.config.wheels],
      suspension: CONFIG.SUSPENSION[preset.config.suspension],
      brakes: CONFIG.BRAKES[preset.config.brakes],
      engineTuning: CONFIG.ENGINE_TUNING[preset.config.engineTuning],
      exhaustSystem: CONFIG.EXHAUST_SYSTEMS[preset.config.exhaustSystem],
    });
  }

  getTotalPrice() {
    let total = this.getPriceForVersion();
    total += this.state.paint.price || 0;
    total += this.state.wheels.price || 0;
    total += this.state.suspension.price || 0;
    total += this.state.brakes.price || 0;
    total += this.state.interior.price || 0;
    total += this.state.headlights.price || 0;
    total += this.state.tailLights.price || 0;
    total += this.state.windowTint.price || 0;
    total += this.state.engineTuning.price || 0;
    total += this.state.exhaustSystem.price || 0;

    for (const kit of this.state.bodyKits) {
      total += kit.price || 0;
    }

    for (const part of this.state.carbonParts) {
      total += part.price || 0;
    }

    return total;
  }

  getPriceForVersion() {
    const versionKey = this.state.version;
    return CONFIG.VERSIONS[versionKey]?.price || 650000;
  }

  getPerformanceStats() {
    const version = CONFIG.VERSIONS[this.state.version];
    const tuning = this.state.engineTuning;
    const exhaust = this.state.exhaustSystem;

    let horsepower = version.horsepower + tuning.horsepower;
    let torque = version.torque + tuning.torque;

    // Exhaust bonus (mały bonus jeśli nie Stock)
    if (exhaust.type !== 'oem' && tuning.stage > 0) {
      horsepower += 10;
      torque += 15;
    }

    // Approximate acceleration (0-100 km/h)
    const baseAccel = 3.9;
    const acceleration = Math.max(2.5, baseAccel - (horsepower / 500));

    return {
      horsepower: Math.round(horsepower),
      torque: Math.round(torque),
      acceleration: acceleration.toFixed(2),
      topSpeed: 300 + (horsepower - 430) / 10,
    };
  }

  getTotalWeight() {
    let weight = 1700; // Base weight

    if (this.state.wheels.weight) {
      weight -= 20; // Original wheels
      weight += this.state.wheels.weight / 1000;
    }

    for (const part of this.state.carbonParts) {
      if (part.weight) {
        weight -= part.weight / 2;
      }
    }

    return weight.toFixed(1);
  }

  saveToHistory() {
    this.history = this.history.slice(0, this.historyIndex + 1);
    this.history.push(structuredClone(this.state));
    this.historyIndex++;

    if (this.history.length > 50) {
      this.history.shift();
      this.historyIndex--;
    }
  }

  undo() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this.state = structuredClone(this.history[this.historyIndex]);
      this.notifyListeners();
    }
  }

  redo() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this.state = structuredClone(this.history[this.historyIndex]);
      this.notifyListeners();
    }
  }

  exportConfiguration() {
    return {
      version: this.state.version,
      lci: this.state.lci,
      paint: this.state.paint,
      wheels: this.state.wheels,
      suspension: this.state.suspension,
      brakes: this.state.brakes,
      bodyKits: Array.from(this.state.bodyKits),
      carbonParts: Array.from(this.state.carbonParts),
      interior: this.state.interior,
      headlights: this.state.headlights,
      tailLights: this.state.tailLights,
      windowTint: this.state.windowTint,
      engineTuning: this.state.engineTuning,
      exhaustSystem: this.state.exhaustSystem,
      timestamp: Date.now(),
    };
  }

  importConfiguration(config) {
    if (!config || typeof config !== 'object' || Array.isArray(config)) throw new Error('Invalid configuration');
    const next = this.getDefaultState();
    const pick = (list, value, fallback) => list.find(item => item.name === value?.name) || fallback;
    if (Object.hasOwn(CONFIG.VERSIONS, config.version)) next.version = config.version;
    if (Object.hasOwn(CONFIG.LCI_VERSIONS, config.lci)) next.lci = config.lci;
    if (/^#[0-9a-f]{6}$/i.test(config.paint?.hex)) {
      next.paint = (config.paint.name === 'Custom Color' ? null : CONFIG.PAINT_COLORS.find(item => item.hex === config.paint.hex)) || {
        name: 'Custom Color', hex: config.paint.hex, type: 'custom', price: Math.max(0, Math.min(50000, Number(config.paint.price) || 0))
      };
    }
    for (const [key, list] of Object.entries({ wheels: CONFIG.WHEELS, suspension: CONFIG.SUSPENSION, brakes: CONFIG.BRAKES, interior: CONFIG.INTERIOR, headlights: CONFIG.HEADLIGHTS, tailLights: CONFIG.TAIL_LIGHTS, windowTint: CONFIG.WINDOW_TINT, engineTuning: CONFIG.ENGINE_TUNING, exhaustSystem: CONFIG.EXHAUST_SYSTEMS })) {
      next[key] = pick(list, config[key], next[key]);
    }
    for (const [key, list] of Object.entries({bodyKits: CONFIG.BODY_KITS, carbonParts: CONFIG.CARBON_PARTS})) {
      if (Array.isArray(config[key])) next[key] = new Set(config[key].map(item => pick(list, item, null)).filter(Boolean));
    }
    this.setState(next);
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notifyListeners() {
    this.listeners.forEach(callback => callback(this.state));
  }

  getState() {
    return this.state;
  }
}

export default new StateManager();
