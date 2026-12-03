// ========== UI Manager Module ==========
import * as CONFIG from './config.js';

class UIManager {
  constructor(stateManager, viewer) {
    this.state = stateManager;
    this.viewer = viewer;
    this.init();
  }

  init() {
    this.setupVersions();
    this.setupPaint();
    this.setupWheels();
    this.setupChassis();
    this.setupBody();
    this.setupTuning();
    this.setupInterior();
    this.setupPresets();
    this.setupTabNavigation();
    this.setupViewportControls();
    this.setupPriceDisplay();
    this.setupModals();
    this.setupKeyboardShortcuts();
    this.setupExtraControls();
    this.refreshAllUI();
  }

  setupVersions() {
    const grid = document.getElementById('versionsGrid');
    CONFIG.VERSIONS && Object.entries(CONFIG.VERSIONS).forEach(([key, version]) => {
      const option = this.createOptionElement(version.name, version.describe, `${version.price.toLocaleString('pl-PL')} zł`, false, () => {
        this.state.setState({ version: key });
        this.updateVersionUI();
        this.updatePrice();
      });
      grid.appendChild(option);
    });

    const lciGrid = document.getElementById('lciGrid');
    Object.entries(CONFIG.LCI_VERSIONS).forEach(([key, lci]) => {
      const option = this.createOptionElement(lci.name, lci.changes, 'Incluído', false, () => {
        this.state.setState({ lci: key });
        this.updatePrice();
      });
      lciGrid.appendChild(option);
    });
  }

  setupPaint() {
    const container = document.getElementById('factoryColors');
    CONFIG.PAINT_COLORS.forEach(paint => {
      const div = document.createElement('div');
      div.className = 'color-option';

      const swatch = document.createElement('div');
      swatch.className = 'color-swatch';
      swatch.style.background = paint.hex;
      swatch.dataset.hex = paint.hex;
      if (paint === this.state.getState().paint) swatch.classList.add('active');

      swatch.onclick = () => {
        this.state.updatePaint(paint);

        this.updatePaintUI();
        this.updatePrice();
        this.showMessage(`✓ ${paint.name} selected`);
      };

      const name = document.createElement('div');
      name.className = 'color-name';
      name.textContent = paint.name;

      div.append(swatch, name);
      container.append(div);
    });
  }

  setupWheels() {
    const wheelsGrid = document.getElementById('wheelsGrid');
    CONFIG.WHEELS.forEach((wheel, idx) => {
      const option = this.createOptionElement(
        wheel.name,
        wheel.desc,
        wheel.price > 0 ? `+${wheel.price.toLocaleString('pl-PL')} zł` : 'Gratis',
        idx === 0,
        () => {
          this.state.updateWheels(wheel);
          this.updateWheelsUI();
          this.updatePrice();
          this.updateWheelSpecs(wheel);
        }
      );
      wheelsGrid.appendChild(option);
    });

    const suspensionGrid = document.getElementById('suspensionGrid');
    CONFIG.SUSPENSION.forEach((susp, idx) => {
      const option = this.createOptionElement(
        susp.name,
        susp.desc,
        susp.price > 0 ? `+${susp.price.toLocaleString('pl-PL')} zł` : 'Gratis',
        idx === 0,
        () => {
          this.state.updateSuspension(susp);
          this.updateSuspensionUI();
          this.updatePrice();
        }
      );
      suspensionGrid.appendChild(option);
    });
  }

  setupChassis() {
    const brakesGrid = document.getElementById('brakesGrid');
    CONFIG.BRAKES.forEach((brake, idx) => {
      const option = this.createOptionElement(
        brake.name,
        brake.desc,
        brake.price > 0 ? `+${brake.price.toLocaleString('pl-PL')} zł` : 'Gratis',
        idx === 0,
        () => {
          this.state.updateBrakes(brake);
          this.updatePrice();
        }
      );
      brakesGrid.appendChild(option);
    });

    const tintGrid = document.getElementById('tintGrid');
    CONFIG.WINDOW_TINT.forEach((tint, idx) => {
      const option = this.createOptionElement(
        tint.name,
        tint.desc,
        tint.price > 0 ? `+${tint.price.toLocaleString('pl-PL')} zł` : 'Gratis',
        idx === 0,
        () => {
          this.state.setState({ windowTint: tint });
          this.updatePrice();
        }
      );
      tintGrid.appendChild(option);
    });

    const headlightsGrid = document.getElementById('headlightsGrid');
    CONFIG.HEADLIGHTS.forEach((light, idx) => {
      const option = this.createOptionElement(
        light.name,
        light.desc,
        light.price > 0 ? `+${light.price.toLocaleString('pl-PL')} zł` : 'Gratis',
        idx === 0,
        () => {
          this.state.setState({ headlights: light });
          this.updatePrice();
        }
      );
      headlightsGrid.appendChild(option);
    });

    const tailLightsGrid = document.getElementById('tailLightsGrid');
    CONFIG.TAIL_LIGHTS.forEach((light, idx) => {
      const option = this.createOptionElement(
        light.name,
        light.desc,
        light.price > 0 ? `+${light.price.toLocaleString('pl-PL')} zł` : 'Gratis',
        idx === 0,
        () => {
          this.state.setState({ tailLights: light });
          this.updatePrice();
        }
      );
      tailLightsGrid.appendChild(option);
    });
  }

  setupBody() {
    const bodyGrid = document.getElementById('bodyKitsGrid');
    CONFIG.BODY_KITS.forEach(kit => {
      const div = document.createElement('div');
      div.className = 'option';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = `kit-${kit.name}`;

      const label = document.createElement('label');
      label.htmlFor = `kit-${kit.name}`;
      label.style.flex = '1';
      label.innerHTML = `
        <div class="option-name">${kit.name}</div>
        <div class="option-price">+${kit.price.toLocaleString('pl-PL')} zł</div>
        <div class="option-desc">${kit.category} - ${kit.type}</div>
      `;

      checkbox.onchange = () => {
        this.state.toggleBodyKit(kit);
        this.updatePrice();
        this.showMessage(`${checkbox.checked ? '✓ Added' : '✕ Removed'}: ${kit.name}`);
      };

      div.appendChild(checkbox);
      div.appendChild(label);
      bodyGrid.appendChild(div);
    });

    const carbonGrid = document.getElementById('carbonPartsGrid');
    CONFIG.CARBON_PARTS.forEach(part => {
      const div = document.createElement('div');
      div.className = 'option';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = `carbon-${part.name}`;

      const label = document.createElement('label');
      label.htmlFor = `carbon-${part.name}`;
      label.style.flex = '1';
      label.innerHTML = `
        <div class="option-name">${part.name}</div>
        <div class="option-price">+${part.price.toLocaleString('pl-PL')} zł</div>
        <div class="option-desc">Weight saved: ${part.weight}kg</div>
      `;

      checkbox.onchange = () => {
        this.state.toggleCarbonPart(part);
        this.updatePrice();
        this.showMessage(`${checkbox.checked ? '✓ Added' : '✕ Removed'}: ${part.name}`);
      };

      div.appendChild(checkbox);
      div.appendChild(label);
      carbonGrid.appendChild(div);
    });
  }

  setupTuning() {
    const engineGrid = document.getElementById('engineTuningGrid');
    CONFIG.ENGINE_TUNING.forEach((tune, idx) => {
      const option = this.createOptionElement(
        tune.name,
        tune.desc,
        tune.price > 0 ? `+${tune.price.toLocaleString('pl-PL')} zł` : 'Stock',
        idx === 0,
        () => {
          this.state.updateEngineStage(tune);
          this.updatePrice();
          this.updatePerformanceStats();
        }
      );
      engineGrid.appendChild(option);
    });

    const exhaustGrid = document.getElementById('exhaustGrid');
    CONFIG.EXHAUST_SYSTEMS.forEach((exhaust, idx) => {
      const option = this.createOptionElement(
        exhaust.name,
        exhaust.desc,
        exhaust.price > 0 ? `+${exhaust.price.toLocaleString('pl-PL')} zł` : 'OEM',
        idx === 0,
        () => {
          this.state.updateExhaust(exhaust);
          this.updatePrice();
          this.updatePerformanceStats();
        }
      );
      exhaustGrid.appendChild(option);
    });
  }

  setupInterior() {
    const interiorGrid = document.getElementById('interiorGrid');
    CONFIG.INTERIOR.forEach((interior, idx) => {
      const option = this.createOptionElement(
        interior.name,
        interior.desc,
        interior.price > 0 ? `+${interior.price.toLocaleString('pl-PL')} zł` : 'Standard',
        idx === 0,
        () => {
          this.state.setState({ interior });
          this.updatePrice();
        }
      );
      interiorGrid.appendChild(option);
    });
  }

  setupPresets() {
    const presetsGrid = document.getElementById('presetsGrid');
    CONFIG.PRESETS.forEach(preset => {
      const card = document.createElement('div');
      card.className = 'preset-card';
      card.innerHTML = `
        <div class="preset-name">⭐ ${preset.name}</div>
        <div class="preset-desc">${preset.desc}</div>
      `;
      card.onclick = () => {
        this.state.applyPreset(preset);
        this.refreshAllUI();
        this.showMessage(`✓ Preset applied: ${preset.name}`);
      };
      presetsGrid.appendChild(card);
    });
  }

  setupTabNavigation() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.onclick = () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        document.querySelectorAll(`[data-tab="${tab}"]`).forEach(c => c.classList.add('active'));
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      };
    });
  }

  setupViewportControls() {
    document.getElementById('doorsBtn').disabled = true; document.getElementById('doorsBtn').title = 'Brak przygotowanej animacji 3D';
    document.getElementById('hoodBtn').disabled = true; document.getElementById('hoodBtn').title = 'Brak przygotowanej animacji 3D';
    document.getElementById('trunkBtn').disabled = true; document.getElementById('trunkBtn').title = 'Brak przygotowanej animacji 3D';
    document.getElementById('lightsBtn').onclick = () => { const on = document.getElementById('lightsBtn').classList.toggle('active'); this.state.setState({lightsOn:on}); };
    document.getElementById('resetViewBtn').onclick = () => { this.viewer.resetView(); document.getElementById('autoRotateBtn').classList.remove('active'); };
    document.getElementById('autoRotateBtn').onclick = () => {
      const btn = document.getElementById('autoRotateBtn');
      const isActive = btn.classList.toggle('active');
      this.viewer.toggleAutoRotate(isActive);
    };
    document.getElementById('screenshotBtn').onclick = () => this.takeScreenshot();
    document.getElementById('environmentSelect').onchange = (e) => this.changeEnvironment(e.target.value);
  }

  setupPriceDisplay() {
    this.state.subscribe(() => this.refreshAllUI());
  }

  setupModals() {
    document.getElementById('summaryBtn').onclick = () => this.showSummaryModal();
    document.getElementById('compareBtn').onclick = () => this.showComparisonModal();
    document.getElementById('saveConfigBtn').onclick = () => this.saveConfiguration();
    document.getElementById('loadConfigBtn').onclick = () => document.getElementById('configFile').click();
    document.getElementById('exportPdfBtn').onclick = () => this.exportPDF();
    document.getElementById('downloadJsonBtn').onclick = () => this.downloadJSON();
    document.getElementById('copySummaryLink').onclick = () => this.copySummaryLink();

    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.onclick = () => btn.closest('.modal').classList.remove('active');
    });

    // Click outside modal to close
    document.querySelectorAll('.modal').forEach(modal => {
      modal.onclick = (e) => {
        if (e.target === modal) modal.classList.remove('active');
      };
    });
  }

  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'z') this.state.undo();
      if (e.ctrlKey && e.key === 'y') this.state.redo();
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
      }
    });

    document.getElementById('undoBtn').onclick = () => this.state.undo();
    document.getElementById('redoBtn').onclick = () => this.state.redo();
    document.getElementById('resetBtn').onclick = () => {
      if (confirm('Reset all configuration to defaults?')) {
        this.state.setState(this.state.getDefaultState());
        this.refreshAllUI();
      }
    };
  }

  createOptionElement(name, desc, price, selected, onClick) {
    const div = document.createElement('div');
    div.className = 'option' + (selected ? ' selected' : '');
    div.innerHTML = `
      <div class="option-header">
        <div class="option-name">${name}</div>
        <div class="option-price">${price}</div>
      </div>
      <div class="option-desc">${desc}</div>
    `;
    div.onclick = onClick;
    return div;
  }

  updatePrice() {
    const total = this.state.getTotalPrice();
    const basePrice = this.state.getPriceForVersion();
    const optionsPrice = total - basePrice;

    document.getElementById('basePrice').textContent = basePrice.toLocaleString('pl-PL') + ' zł';
    document.getElementById('optionsPrice').textContent = (optionsPrice > 0 ? '+' : '') + optionsPrice.toLocaleString('pl-PL') + ' zł';
    document.getElementById('totalPrice').textContent = total.toLocaleString('pl-PL') + ' zł';
    document.getElementById('weightInfo').textContent = `Weight: ${this.state.getTotalWeight()} kg`;
  }

  updatePerformanceStats() {
    const stats = this.state.getPerformanceStats();
    const html = `
      <div><span class="label">HP:</span> <span class="value">${stats.horsepower}</span></div>
      <div><span class="label">Torque:</span> <span class="value">${stats.torque} Nm</span></div>
      <div><span class="label">0-100 km/h:</span> <span class="value">${stats.acceleration}s</span></div>
      <div><span class="label">Top Speed:</span> <span class="value">${Math.round(stats.topSpeed)} km/h</span></div>
    `;
    document.getElementById('performanceStats').innerHTML = html;
  }

  updateWheelSpecs(wheel) {
    const html = `
      <div>Wheel: ${wheel.name}</div>
      <div>Size: ${wheel.size}</div>
      <div>Offset: ${wheel.offset}</div>
      <div>Weight: ${wheel.weight}g</div>
      <div>Tires: ${wheel.tires}</div>
    `;
    document.getElementById('wheelSpecs').innerHTML = html;
  }

  updatePaintUI() {
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.color-swatch').forEach(el => el.classList.toggle('active', el.dataset.hex === this.state.getState().paint.hex));
  }

  updateWheelsUI() {
    document.querySelectorAll('#wheelsGrid .option').forEach((opt, idx) => {
      opt.classList.toggle('selected', CONFIG.WHEELS[idx].name === this.state.getState().wheels.name);
    });
  }

  updateSuspensionUI() {
    document.querySelectorAll('#suspensionGrid .option').forEach((opt, idx) => {
      opt.classList.toggle('selected', CONFIG.SUSPENSION[idx].name === this.state.getState().suspension.name);
    });
  }

  updateVersionUI() {
    document.querySelectorAll('#versionsGrid .option').forEach((opt, idx) => {
      opt.classList.toggle('selected', Object.keys(CONFIG.VERSIONS)[idx] === this.state.getState().version);
    });
  }

  refreshAllUI() {
    const state = this.state.getState();
    this.updatePrice(); this.updatePerformanceStats(); this.updatePaintUI(); this.updateWheelsUI(); this.updateVersionUI(); this.updateSuspensionUI(); this.updateWheelSpecs(state.wheels);
    document.querySelectorAll('#lciGrid .option').forEach((el, i) => el.classList.toggle('selected', Object.keys(CONFIG.LCI_VERSIONS)[i] === state.lci));
    for (const [id, key, list] of [['brakesGrid','brakes',CONFIG.BRAKES],['tintGrid','windowTint',CONFIG.WINDOW_TINT],['headlightsGrid','headlights',CONFIG.HEADLIGHTS],['tailLightsGrid','tailLights',CONFIG.TAIL_LIGHTS],['engineTuningGrid','engineTuning',CONFIG.ENGINE_TUNING],['exhaustGrid','exhaustSystem',CONFIG.EXHAUST_SYSTEMS],['interiorGrid','interior',CONFIG.INTERIOR]]) {
      document.querySelectorAll(`#${id} .option`).forEach((el,i) => el.classList.toggle('selected', list[i].name === state[key].name));
    }
    CONFIG.BODY_KITS.forEach(kit => { document.getElementById(`kit-${kit.name}`).checked = [...state.bodyKits].some(item => item.name === kit.name); });
    CONFIG.CARBON_PARTS.forEach(part => { document.getElementById(`carbon-${part.name}`).checked = [...state.carbonParts].some(item => item.name === part.name); });
    document.getElementById('customColorInput').value = state.paint.hex;
    document.getElementById('lightsBtn').classList.toggle('active', state.lightsOn);
    document.getElementById('undoBtn').disabled = this.state.historyIndex <= 0;
    document.getElementById('redoBtn').disabled = this.state.historyIndex >= this.state.history.length - 1;
  }

  setupExtraControls() {
    document.getElementById('applyCustomColorBtn').onclick = () => {
      const hex = document.getElementById('customColorInput').value;
      const price = Math.max(0, Math.min(50000, Number(document.getElementById('customPriceInput').value) || 0));
      this.state.updatePaint({name: 'Custom Color', hex, type: 'custom', price});
      this.showMessage('✓ Custom color applied');
    };
    document.getElementById('shareBtn').onclick = () => this.copySummaryLink();
    document.getElementById('savePreviousBtn').onclick = () => {
      this.previousConfig = {config: this.state.exportConfiguration(), price: this.state.getTotalPrice()};
      this.showComparisonModal(); this.showMessage('✓ Configuration saved for comparison');
    };
    document.getElementById('swapComparisonBtn').onclick = () => {
      if (!this.previousConfig) return;
      const previous = this.previousConfig;
      this.previousConfig = {config: this.state.exportConfiguration(), price: this.state.getTotalPrice()};
      this.state.importConfiguration(previous.config); this.showComparisonModal();
    };
  }

  showMessage(text) {
    const status = document.getElementById('status');
    status.textContent = text;
    status.hidden = false;
    clearTimeout(this.statusTimer);
    this.statusTimer = setTimeout(() => { status.hidden = true; }, 4000);
  }

  takeScreenshot() {
    const dataUrl = this.viewer.takeScreenshot();
    if (!dataUrl) return this.showMessage('Najpierw wczytaj model 3D.');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `BMW-M4-Config-${Date.now()}.png`;
    link.click();
    this.showMessage('📸 Screenshot downloaded');
  }

  changeEnvironment(env) {
    this.viewer.changeEnvironment(env);
    this.showMessage(`🌍 Environment: ${env}`);
  }

  showSummaryModal() {
    const modal = document.getElementById('summaryModal');
    const state = this.state.getState();
    const stats = this.state.getPerformanceStats();

    document.getElementById('summaryBase').innerHTML = `
      <div>Version: <strong>${CONFIG.VERSIONS[state.version].name}</strong></div>
      <div>LCI: <strong>${CONFIG.LCI_VERSIONS[state.lci].name}</strong></div>
      <div>Paint: <strong>${state.paint.name}</strong></div>
      <div>Wheels: <strong>${state.wheels.name}</strong></div>
      <div>Suspension: <strong>${state.suspension.name}</strong></div>
    `;

    document.getElementById('summaryPerformance').innerHTML = `
      <div>Horsepower: <strong>${stats.horsepower} HP</strong></div>
      <div>Torque: <strong>${stats.torque} Nm</strong></div>
      <div>0-100 km/h: <strong>${stats.acceleration}s</strong></div>
      <div>Weight: <strong>${this.state.getTotalWeight()} kg</strong></div>
    `;

    const customizations = Array.from(state.bodyKits).map(k => k.name).concat(Array.from(state.carbonParts).map(p => p.name));
    document.getElementById('summaryCustom').innerHTML = `
      <div>${customizations.length > 0 ? customizations.join('<br>') : 'No custom parts'}</div>
    `;

    document.getElementById('summaryPrice').textContent = this.state.getTotalPrice().toLocaleString('pl-PL') + ' zł';

    modal.classList.add('active');
  }

  showComparisonModal() {
    const table = document.createElement('table');
    const current = this.state.exportConfiguration(); const previous = this.previousConfig;
    for (const row of [['Option','Current','Saved'],['Version',CONFIG.VERSIONS[current.version].name,previous ? CONFIG.VERSIONS[previous.config.version].name : '—'], ['Paint',current.paint.name,previous?.config.paint.name || '—'],['Wheels',current.wheels.name,previous?.config.wheels.name || '—'],['Engine',current.engineTuning.name,previous?.config.engineTuning.name || '—'],['Total',this.state.getTotalPrice().toLocaleString('pl-PL')+' zł',previous ? previous.price.toLocaleString('pl-PL')+' zł' : '—']]) {
      const tr = table.insertRow(); for (const val of row) tr.insertCell().textContent = val;
    }
    document.getElementById('comparisonTable').replaceChildren(table);
    document.getElementById('swapComparisonBtn').disabled = !previous;
    document.getElementById('compareModal').classList.add('active');
  }

  saveConfiguration() {
    const config = this.state.exportConfiguration();
    const json = JSON.stringify(config, null, 2);
    const link = document.createElement('a');
    link.href = `data:text/json;charset=utf-8,${encodeURIComponent(json)}`;
    link.download = `bmw-config-${Date.now()}.json`;
    link.click();
    this.showMessage('💾 Configuration saved');
  }

  downloadJSON() {
    this.saveConfiguration();
  }

  exportPDF() {
    window.print();
  }

  async copySummaryLink() {
    const url = new URL(location.href);
    url.searchParams.set('config', JSON.stringify(this.state.exportConfiguration()));
    try { await navigator.clipboard.writeText(url.href); this.showMessage('✓ Link copied (requires same server)'); }
    catch { window.prompt('Copy configuration link:', url.href); }
  }
}

export default UIManager;
