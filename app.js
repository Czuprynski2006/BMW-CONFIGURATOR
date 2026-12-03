import StateManager from './state.js';
import UIManager from './ui.js';

// UI remains usable even when WebGL or the Three.js CDN is unavailable.
const noop = () => {};
let viewer = {updatePaint:noop, toggleAutoRotate:noop, resetView:noop, changeEnvironment:noop, takeScreenshot:()=>null};
const ui = new UIManager(StateManager, {
  updatePaint:(...a)=>viewer.updatePaint(...a), toggleAutoRotate:(...a)=>viewer.toggleAutoRotate(...a),
  resetView:(...a)=>viewer.resetView(...a), changeEnvironment:(...a)=>viewer.changeEnvironment(...a),
  takeScreenshot:()=>viewer.takeScreenshot()
});
const modelStatus = document.getElementById('modelStatus');
function status(message, error=false) { modelStatus.textContent=message; modelStatus.hidden=!message; modelStatus.classList.toggle('error',error); }
function applyState(state) { viewer.updatePaint(state.paint.hex); viewer.applyVisualState?.(state); }
StateManager.subscribe(applyState);
const params = new URLSearchParams(location.search);
if (params.has('config')) {
  try { const raw=params.get('config'); let config; try {config=JSON.parse(raw);} catch {config=JSON.parse(atob(raw));} StateManager.importConfiguration(config); }
  catch { ui.showMessage('Nieprawidłowa konfiguracja w adresie.'); }
}
document.getElementById('configFile').onchange = async e => {
  try { const file=e.target.files[0]; if (!file) return; StateManager.importConfiguration(JSON.parse(await file.text())); ui.showMessage('✓ Configuration loaded'); }
  catch { ui.showMessage('Nieprawidłowy plik konfiguracji.'); }
  finally { e.target.value=''; }
};
let ready;
async function initializeViewer() {
  if (ready) return ready;
  ready=(async()=>{
    const {default: BMW3DViewer}=await import('./viewer.js');
    viewer=new BMW3DViewer(document.getElementById('canvas'));
    return viewer;
  })();
  try {return await ready;} catch(error) {ready=null; throw error;}
}
let loading=false;
async function loadModel(file=null) {
  if (loading) return;
  loading=true; document.getElementById('chooseModelBtn').disabled=true;
  status('Ładowanie silnika 3D i modelu BMW…');
  try {
    await initializeViewer();
    await viewer.loadModel(file,progress=>status(`Ładowanie BMW… ${progress}%`));
    applyState(StateManager.getState());
    viewer.changeEnvironment(document.getElementById('environmentSelect').value);
    viewer.toggleAutoRotate(document.getElementById('autoRotateBtn').classList.contains('active'));
    status(viewer.paintMaterials.length ? '' : 'Model wczytany, ale nie rozpoznano materiału lakieru.');
    ui.showMessage('✓ Model 3D wczytany');
  } catch (error) {
    console.error('BMW 3D:',error);
    status('Nie udało się uruchomić 3D: '+error.message+'\nSprawdź połączenie z internetem, WebGL i uruchom projekt przez localhost. Możesz też wybrać plik GLB.',true);
  } finally { loading=false; document.getElementById('chooseModelBtn').disabled=false; }
}
document.getElementById('chooseModelBtn').onclick=()=>document.getElementById('modelFile').click();
document.getElementById('modelFile').onchange=e=>{const file=e.target.files[0];e.target.value='';if(file)loadModel(file);};
loadModel();
