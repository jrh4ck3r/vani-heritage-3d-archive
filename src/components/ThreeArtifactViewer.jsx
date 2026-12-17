import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildArtifactModel } from '../three/buildArtifactModel';

export default function ThreeArtifactViewer({
  artifact,
  activeSectionKey,
  onSelectSection,
  autoRotate,
  cardOpen,
  resetSignal
}) {
  const containerRef = useRef(null);
  const hotspotsRef = useRef({});
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const modelHandleRef = useRef(null);
  const transitionRef = useRef(null);
  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const onSelectSectionRef = useRef(onSelectSection);
  onSelectSectionRef.current = onSelectSection;

  const artifactRef = useRef(artifact);
  artifactRef.current = artifact;

  const [loading, setLoading] = useState(true);
  const [hoverInfo, setHoverInfo] = useState({ visible: false, text: '', x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    setLoading(true);
    setHoverInfo((prev) => ({ ...prev, visible: false }));
    transitionRef.current = null;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x121110);
    scene.fog = new THREE.FogExp2(0x121110, 0.055);

    const initialSec = artifact.sections.latar_belakang;
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(...initialSec.camPos);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Environment Map (RoomEnvironment) for realistic metallic/glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    scene.environment = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Museum Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xfff5e4, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.45);
    keyLight.position.set(3.5, 6.0, 3.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 15;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdce8ff, 0.85);
    rimLight.position.set(-4.0, 4.2, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffb84d, 0.45, 10);
    fillLight.position.set(0, 1.2, 2.8);
    scene.add(fillLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.1;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(...initialSec.camTarget);
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.1;
    controls.update();
    controlsRef.current = controls;

    controls.addEventListener('start', () => {
      transitionRef.current = null;
    });

    let disposed = false;
    let activeGroup = null;

    buildArtifactModel(artifact, renderer).then((handle) => {
      if (disposed) return;
      modelHandleRef.current = handle;
      activeGroup = handle.group;
      scene.add(activeGroup);
      setLoading(false);
    });

    // Raycaster for direct 3D click & hover tooltip
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const handle = modelHandleRef.current;
      if (!handle?.hitTarget) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObject(handle.hitTarget, true);

      if (intersects.length > 0) {
        renderer.domElement.style.cursor = 'pointer';
        const hitKey = handle.getSectionFromHit(intersects[0].point);
        const hitSec = artifactRef.current.sections[hitKey];
        if (hitSec) {
          setHoverInfo({
            visible: true,
            text: `Klik: ${hitSec.title}`,
            x: e.clientX + 14,
            y: e.clientY + 14
          });
        }
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoverInfo((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      }
    };

    const onPointerUp = (e) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return;

      const handle = modelHandleRef.current;
      if (!handle?.hitTarget) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObject(handle.hitTarget, true);
      if (intersects.length > 0) {
        const hitKey = handle.getSectionFromHit(intersects[0].point);
        onSelectSectionRef.current(hitKey, true);
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (transitionRef.current) {
        const tr = transitionRef.current;
        tr.progress += 0.035;
        const t = Math.min(tr.progress, 1);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        camera.position.lerpVectors(tr.startPos, tr.endPos, ease);
        controls.target.lerpVectors(tr.startTarget, tr.endTarget, ease);
        if (t >= 1) transitionRef.current = null;
      }

      controls.autoRotate = autoRotateRef.current;
      controls.update();

      // Update 2D screen positions of 3D hotspot pins
      const width = window.innerWidth;
      const height = window.innerHeight;
      Object.values(artifactRef.current.sections).forEach((sec) => {
        const el = hotspotsRef.current[sec.id];
        if (!el) return;
        const proj = new THREE.Vector3(...sec.pinPos).project(camera);
        if (proj.z > 1) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }
        const x = (proj.x * 0.5 + 0.5) * width;
        const y = (-(proj.y * 0.5) + 0.5) * height;
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
      if (activeGroup) scene.remove(activeGroup);
      modelHandleRef.current = null;
    };
  }, [artifact]);

  // Smooth camera transition whenever activeSectionKey or resetSignal changes
  useEffect(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const sec = artifact.sections[activeSectionKey];
    if (!camera || !controls || !sec) return;

    transitionRef.current = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...sec.camPos),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...sec.camTarget),
      progress: 0
    };
  }, [artifact, activeSectionKey, resetSignal]);

  // Wedding Card 3D open/close animation
  useEffect(() => {
    if (modelHandleRef.current?.setCardOpenProgress) {
      modelHandleRef.current.setCardOpenProgress(cardOpen);
    }
  }, [cardOpen]);

  return (
    <>
      <div ref={containerRef} id="canvas-container" />

      {/* 2D Projected 3D Hotspot Overlay Pins */}
      <div id="hotspots-layer">
        {Object.values(artifact.sections).map((sec) => {
          const isActive = sec.id === activeSectionKey;
          return (
            <button
              key={sec.id}
              ref={(el) => {
                hotspotsRef.current[sec.id] = el;
              }}
              type="button"
              className="hotspot-pin"
              aria-label={`${sec.number}. ${sec.title}`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSection(sec.id, true);
              }}
            >
              <span className="pin-ring-wrap">
                <span className="hotspot-ring" />
                <span className={`pin-circle ${isActive ? 'is-active' : ''}`}>{sec.number}</span>
              </span>
              <span className={`pin-label ${isActive ? 'is-active' : ''}`}>{sec.title}</span>
            </button>
          );
        })}
      </div>

      {/* Hover Tooltip */}
      <div
        id="hover-hint"
        style={{
          opacity: hoverInfo.visible ? 1 : 0,
          left: `${hoverInfo.x}px`,
          top: `${hoverInfo.y}px`
        }}
      >
        {hoverInfo.text}
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div id="loader">
          <div className="loader-spinner" />
          <p className="loader-title">Menjana Model 3D {artifact.shortName}...</p>
          <p className="loader-sub">Tekstur permukaan, pencahayaan studio &amp; perincian artifak</p>
        </div>
      )}
    </>
  );
}
