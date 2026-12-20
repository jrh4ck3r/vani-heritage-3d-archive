import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildArtifactModel } from '../three/buildArtifactModel';

const LIGHTING_PRESETS = {
  hangat: { key: 0xfff0d4, keyInt: 3.3, fill: 0xffe2b5, fillInt: 1.75, amb: 1.25, hemiInt: 1.15, envInt: 1.05, exposure: 1.28, bg: 0x1c1510 },
  galeri: { key: 0xffffff, keyInt: 3.7, fill: 0xe6f0ff, fillInt: 2.1, amb: 1.55, hemiInt: 1.4, envInt: 1.3, exposure: 1.35, bg: 0x24201c },
  dramatik: { key: 0xffd78a, keyInt: 3.5, fill: 0x7b98c4, fillInt: 1.1, amb: 0.75, hemiInt: 0.75, envInt: 0.72, exposure: 1.18, bg: 0x120e0b }
};

export default function ThreeArtifactViewer({ artifact }) {
  const containerRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const modelHandleRef = useRef(null);

  const [autoRotate, setAutoRotate] = useState(true);
  const [lighting, setLighting] = useState('hangat');
  const [cardOpen, setCardOpen] = useState(0);
  const [loading, setLoading] = useState(true);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    setLoading(true);
    setCardOpen(0);

    const width = container.clientWidth || 700;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const preset = LIGHTING_PRESETS[lighting] || LIGHTING_PRESETS.hangat;
    scene.background = new THREE.Color(preset.bg);
    scene.fog = new THREE.FogExp2(preset.bg, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 5.1);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = preset.exposure;

    // Studio IBL environment map so metallic artifacts (brass, silver, copper) reflect rich light
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    if ('environmentIntensity' in scene) {
      scene.environmentIntensity = preset.envInt;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.0;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI * 0.85;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.1;
    controlsRef.current = controls;

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, preset.amb);
    const hemiLight = new THREE.HemisphereLight(0xfff6e5, 0x4a392a, preset.hemiInt);

    const keyLight = new THREE.DirectionalLight(preset.key, preset.keyInt);
    keyLight.position.set(3.5, 5.5, 4.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);

    const fillLight = new THREE.DirectionalLight(preset.fill, preset.fillInt);
    fillLight.position.set(-3.8, 3.2, 4.2);

    const bounceLight = new THREE.DirectionalLight(0xffe8c2, preset.fillInt * 0.55);
    bounceLight.position.set(3.2, -0.5, 3.5);

    const rimLight = new THREE.PointLight(0xf3d082, 2.4, 14);
    rimLight.position.set(0, 3.4, -3.2);

    scene.add(ambient, hemiLight, keyLight, fillLight, bounceLight, rimLight);

    // Subtle museum floor plane
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(9, 64),
      new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.82, metalness: 0.12 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.76;
    floor.receiveShadow = true;
    scene.add(floor);

    // Floating 3D golden dust particles
    const particleCount = 90;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 9;
      pPos[i * 3 + 1] = Math.random() * 5 - 1.5;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xe6be6a,
      size: 0.035,
      transparent: true,
      opacity: 0.55
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let disposed = false;
    let activeGroup = null;

    buildArtifactModel(artifact, renderer).then((handle) => {
      if (disposed) return;
      modelHandleRef.current = handle;
      activeGroup = handle.group;
      scene.add(activeGroup);
      setLoading(false);
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      particles.rotation.y = elapsed * 0.03;
      controls.autoRotate = autoRotateRef.current;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      envRT.dispose();
      roomEnv.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (activeGroup) scene.remove(activeGroup);
      modelHandleRef.current = null;
    };
  }, [artifact, lighting]);

  useEffect(() => {
    if (modelHandleRef.current?.setCardOpenProgress) {
      modelHandleRef.current.setCardOpenProgress(cardOpen);
    }
  }, [cardOpen]);

  const resetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 0.45, 5.1);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="three-viewer-wrapper">
      <div className="three-hud-top">
        <div className="hud-badge">
          <span className="dot-live" /> Model 3D Three.js • {artifact.id} • {artifact.code}
        </div>

        <div className="hud-controls">
          <button
            type="button"
            className={`hud-btn ${autoRotate ? 'active' : ''}`}
            onClick={() => setAutoRotate((v) => !v)}
          >
            {autoRotate ? '⟳ Putar Auto: ON' : '⟳ Putar Auto: OFF'}
          </button>
          <button type="button" className="hud-btn" onClick={resetCamera}>
            ⌖ Set Semula Kamera
          </button>
          <select
            className="hud-select"
            value={lighting}
            onChange={(e) => setLighting(e.target.value)}
            aria-label="Pilih pencahayaan 3D"
          >
            <option value="hangat">Cahaya: Muzium Hangat</option>
            <option value="galeri">Cahaya: Galeri Terang</option>
            <option value="dramatik">Cahaya: Dramatik</option>
          </select>
        </div>
      </div>

      <div ref={containerRef} className="three-canvas-host" />

      {loading && (
        <div className="three-loading">
          <div className="spinner" />
          <span>Memuatkan Model 3D {artifact.shortName}...</span>
        </div>
      )}

      {artifact.modelType === 'wedding-card' && (
        <div className="card-3d-control">
          <label htmlFor="card-open-slider">
            <span>Lipatan Kad Jemputan 3D</span>
            <strong>{Math.round(cardOpen * 100)}% Terbuka</strong>
          </label>
          <input
            id="card-open-slider"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={cardOpen}
            onChange={(e) => setCardOpen(parseFloat(e.target.value))}
          />
          <button
            type="button"
            className="hud-btn active"
            onClick={() => setCardOpen((v) => (v > 0.5 ? 0 : 1))}
          >
            {cardOpen > 0.5 ? 'Tutup Kad' : 'Buka Kad'}
          </button>
        </div>
      )}

      <div className="three-hud-bottom">
        <span>Seret untuk putar 360° • Skrol untuk zum • Klik kanan untuk gerak</span>
        <span>Imej 2D asli dikekalkan tanpa ubah ciri wajah/reka bentuk</span>
      </div>
    </div>
  );
}
