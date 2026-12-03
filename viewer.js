// ========== Three.js 3D Renderer Module ==========
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

class BMW3DViewer {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.controls = null;
    this.model = null;
    this.paintMaterials = [];
    this.loader = new GLTFLoader();
    this.environments = {};
    this.init();
  }

  init() {
    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      preserveDrawingBuffer: true,
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1a1f28);

    // Environment
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(room, 0.04).texture;
    room.dispose?.();
    pmrem.dispose();

    // Camera
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.01, 100);
    this.camera.position.set(6, 3, 6);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.autoRotateSpeed = 1.2;
    this.controls.autoRotate = false;
    this.controls.dampingFactor = 0.05;

    // Lights
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x697280, 1.3));
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(4, 8, 5);
    light.castShadow = true;
    this.scene.add(light);

    // Handle resize
    this.resizeObserver = new ResizeObserver(() => this.onWindowResize());
    this.resizeObserver.observe(this.canvas.parentElement);
    this.onWindowResize();

    // Animation loop
    this.animate();
  }

  onWindowResize() {
    const container = this.canvas.parentElement;
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  async loadModel(file = null, onProgress = () => {}) {
    const gltf = file ? await this.loader.parseAsync(await file.arrayBuffer(), '') : await this.loader.loadAsync('./bmw_m4_f82.glb', e => { if (e.total) onProgress(Math.round(e.loaded/e.total*100)); });
    this.installModel(gltf);
    return true;
  }

  installModel(gltf) {
    const old = this.model;

    const incoming = gltf.scene;
    const bounds = new THREE.Box3().setFromObject(incoming);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 4.8 / Math.max(size.x, size.y, size.z);

    if (!Number.isFinite(scale)) throw Error('Invalid model dimensions');

    const group = new THREE.Group();
    group.add(incoming);
    incoming.position.sub(center);
    group.scale.setScalar(scale);
    this.model = group;
    if (old) { this.scene.remove(old); old.traverse(obj=>{if(obj.isMesh) {obj.geometry?.dispose(); for (const mat of [obj.material].flat()) mat?.dispose();}}); }
    this.scene.add(this.model);

    this.paintMaterials = [];
    this.glassMaterials = new Set(); this.lightMaterials = new Set(); this.interiorMaterials = new Set();
    this.originalGlass = new Map(); this.originalLights = new Map(); this.originalInterior = new Map();
    this.model.traverse((object) => {
      if (!object.isMesh) return;

      const materials = Array.isArray(object.material) ? object.material : [object.material];
      if (/vt_wheel|tire|opona|felga/i.test(object.name)) return;

      const changed = materials.map((mat) => {
        if (!mat) return mat;
        if (/^ARm4_glass(?:_tinted)?$/i.test(mat.name)) {this.glassMaterials.add(mat);this.originalGlass.set(mat,mat.opacity);}
        if (/^ARm4_(lowbeam|highbeam|runninglight|taillight_alt)/i.test(mat.name) && mat.emissive) {this.lightMaterials.add(mat);this.originalLights.set(mat,{color:mat.emissive.clone(),intensity:mat.emissiveIntensity});}
        if (mat.name === 'ARm4_color_interior') {this.interiorMaterials.add(mat);this.originalInterior.set(mat,mat.color.clone());}
        if (mat.name === 'ARm4_main' || /paint|lakier|body/i.test(mat.name)) {
          const clone = mat.clone();
          this.paintMaterials.push(clone);
          return clone;
        }
        return mat;
      });

      object.material = Array.isArray(object.material) ? changed : changed[0];
    });

    this.modelRadius = Math.max(0.1, size.length() * scale / 2);
    this.resetCamera();
  }

  resetCamera() {
    const vertical = THREE.MathUtils.degToRad(this.camera.fov / 2);
    const horizontal = Math.atan(Math.tan(vertical) * this.camera.aspect);
    const minDist = (this.modelRadius || 2.5) / Math.sin(Math.min(vertical,horizontal)) * 1.12;
    this.camera.position.set(0.78, 0.38, 0.5).normalize().multiplyScalar(minDist);
    this.controls.target.set(0, 0, 0);
    this.controls.minDistance = 2;
    this.controls.maxDistance = Math.max(40, minDist * 2);
    this.camera.far = Math.max(100, minDist * 4); this.camera.updateProjectionMatrix();
    this.controls.update();
    this.controls.saveState();
  }

  updatePaint(hexColor) {
    this.paintMaterials.forEach(mat => {
      mat.color.set(hexColor);
    });
  }

  toggleAutoRotate(state) {
    this.controls.autoRotate = state;
  }

  resetView() {
    this.controls.reset();
    this.controls.autoRotate = false;
  }

  applyVisualState(state) {
    if (!this.model) return;
    for (const mat of this.glassMaterials) {mat.opacity = Math.min(0.98, this.originalGlass.get(mat) + state.windowTint.tint/100);}
    for (const mat of this.lightMaterials) {
      const original=this.originalLights.get(mat);
      if (state.lightsOn) {mat.emissive.set(mat.name.includes('tail') ? 0xff2222 : 0xffffff); mat.emissiveIntensity=3;}
      else {mat.emissive.copy(original.color);mat.emissiveIntensity=original.intensity;}
    }
    for (const mat of this.interiorMaterials) {
      if (state.interior.name === 'Red & Black Leather') mat.color.set('#a31d24');
      else mat.color.copy(this.originalInterior.get(mat));
    }
  }

  changeEnvironment(env) {
    const colors={studio:0x1a1f28,street:0x414754,track:0x68717d,showroom:0x9ca6b2};
    this.scene.background.set(colors[env] ?? colors.studio);
    this.renderer.toneMappingExposure=env==='showroom'?1.35:1.15;
  }

  takeScreenshot() {
    if (!this.model) return null;
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }

  animate() {
    this.frame=requestAnimationFrame(() => this.animate());
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    this.resizeObserver?.disconnect();
    this.renderer.dispose();
    this.controls.dispose();
  }
}

export default BMW3DViewer;
