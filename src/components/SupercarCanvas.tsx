import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { createSupercarModel } from '../three/createSupercarModel';
import { createStudioEnvironment } from '../three/createStudioEnvironment';
import {
  type CameraPresetId,
  type LightingMoodId,
  type PaintFinish,
  type WrapOption,
  evaluateScrollCamera,
  getCameraPresetById,
  LIGHTING_MOODS,
} from '../utils/vantrexLogic';

export interface SupercarCanvasProps {
  paint: PaintFinish;
  activeWrap: WrapOption | null;
  caliperHex: string;
  cameraPreset: CameraPresetId;
  lightingMood: LightingMoodId;
  scrollProgress: number;
  scrollControlActive: boolean;
  autoRotate: boolean;
  onUserOrbitStart?: () => void;
}

// Reusable scratch math objects (zero allocations in render loop)
const _targetColor = new THREE.Color();
const _targetCaliper = new THREE.Color();
const _targetArch = new THREE.Color();
const _targetKey = new THREE.Color();
const _targetRim = new THREE.Color();
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

export function SupercarCanvas({
  paint,
  activeWrap,
  caliperHex,
  cameraPreset,
  lightingMood,
  scrollProgress,
  scrollControlActive,
  autoRotate,
  onUserOrbitStart,
}: SupercarCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [webglReady, setWebglReady] = useState(false);

  const stateRef = useRef({
    paint,
    activeWrap,
    caliperHex,
    cameraPreset,
    lightingMood,
    scrollProgress,
    scrollControlActive,
    autoRotate,
    onUserOrbitStart,
  });

  const triggerRenderRef = useRef<(() => void) | null>(null);
  const cameraTransitionActiveRef = useRef(false);
  const lastPresetRef = useRef<CameraPresetId>(cameraPreset);
  const lastScrollRef = useRef<number>(scrollProgress);

  useEffect(() => {
    const presetChanged = lastPresetRef.current !== cameraPreset;
    const scrollChanged = Math.abs(lastScrollRef.current - scrollProgress) > 0.001;
    if (presetChanged || (scrollControlActive && scrollChanged)) {
      cameraTransitionActiveRef.current = true;
    }
    lastPresetRef.current = cameraPreset;
    lastScrollRef.current = scrollProgress;

    stateRef.current = {
      paint,
      activeWrap,
      caliperHex,
      cameraPreset,
      lightingMood,
      scrollProgress,
      scrollControlActive,
      autoRotate,
      onUserOrbitStart,
    };
    triggerRenderRef.current?.();
  }, [
    paint,
    activeWrap,
    caliperHex,
    cameraPreset,
    lightingMood,
    scrollProgress,
    scrollControlActive,
    autoRotate,
    onUserOrbitStart,
  ]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
        preserveDrawingBuffer: true,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 0.75 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D VANTREX Sports Car Viewport');

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#06070A');
    scene.fog = new THREE.FogExp2('#06070A', 0.048);

    // Mandatory Studio PBR Environment Map on every device
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const initialPreset = getCameraPresetById(stateRef.current.cameraPreset);
    const camera = new THREE.PerspectiveCamera(initialPreset.fov, width / height, 0.1, 80);
    camera.position.set(...initialPreset.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minPolarAngle = 0.14;
    controls.autoRotate = !isSoftwareGl && stateRef.current.autoRotate;
    controls.autoRotateSpeed = 0.65;
    controls.update();

    // Balanced Studio 3-Point Rig + Hemisphere Fill
    const hemiLight = new THREE.HemisphereLight('#b8d0ff', '#161114', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF5EB', 2.45);
    keyLight.position.set(5.5, 7.2, 4.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4.2;
    keyLight.shadow.camera.right = 4.2;
    keyLight.shadow.camera.top = 4.2;
    keyLight.shadow.camera.bottom = -4.2;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#E11D2B', 2.1);
    rimLight.position.set(-5.2, 3.4, -4.4);
    scene.add(rimLight);

    const fillAccent = new THREE.PointLight('#2563EB', 6.5, 14, 1.8);
    fillAccent.position.set(3.2, 1.8, -3.4);
    scene.add(fillAccent);

    // Authentic Studio Softboxes on GPU devices
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const overheadSoftbox = new THREE.RectAreaLight('#ffffff', 4.5, 5.2, 1.8);
      overheadSoftbox.position.set(0, 3.7, 0);
      overheadSoftbox.lookAt(0, 0.5, 0);
      scene.add(overheadSoftbox);

      const sideStrip = new THREE.RectAreaLight('#ffe8eb', 2.6, 4.4, 0.65);
      sideStrip.position.set(0, 1.4, 4.4);
      sideStrip.lookAt(0, 0.6, 0);
      scene.add(sideStrip);
    }

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const studio = createStudioEnvironment(maxAnisotropy);
    scene.add(studio.group);

    const car = createSupercarModel(isSoftwareGl, maxAnisotropy);
    car.group.rotation.y = -0.22;
    scene.add(car.group);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Lifecycle & coalesced render scheduler (software-WebGL safe)
    let disposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTimestamp = performance.now();
    let elapsedTotal = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const stepSimulation = (dt: number): boolean => {
      const s = stateRef.current;
      elapsedTotal += dt;
      let needsAnotherFrame = false;

      // 1. Resolve target paint or wrap material state
      const targetHex = s.activeWrap ? s.activeWrap.overrideHex : s.paint.hex;
      const targetMetalness = s.activeWrap ? s.activeWrap.metalness : s.paint.metalness;
      const targetRoughness = s.activeWrap ? s.activeWrap.roughness : s.paint.roughness;
      const targetClearcoat = s.activeWrap ? s.activeWrap.clearcoat : s.paint.clearcoat;
      const targetClearcoatRough = s.activeWrap ? 0.05 : s.paint.clearcoatRoughness;
      const targetIridescence = s.activeWrap ? s.activeWrap.iridescence : s.paint.iridescence;
      const targetEnvIntensity = s.paint.envMapIntensity;

      const dampSpeed = 7.5;
      const alpha = isSoftwareGl ? 1.0 : 1 - Math.exp(-dampSpeed * dt);

      _targetColor.set(targetHex);
      const bodyMat = car.materials.bodyPaint;
      const colorDiff =
        Math.abs(bodyMat.color.r - _targetColor.r) +
        Math.abs(bodyMat.color.g - _targetColor.g) +
        Math.abs(bodyMat.color.b - _targetColor.b);

      if (colorDiff > 0.002) {
        bodyMat.color.lerp(_targetColor, alpha);
        needsAnotherFrame = true;
      } else {
        bodyMat.color.copy(_targetColor);
      }

      const metalDiff = Math.abs(bodyMat.metalness - targetMetalness);
      const roughDiff = Math.abs(bodyMat.roughness - targetRoughness);
      const coatDiff = Math.abs(bodyMat.clearcoat - targetClearcoat);
      const iridDiff = Math.abs(bodyMat.iridescence - targetIridescence);

      if (metalDiff + roughDiff + coatDiff + iridDiff > 0.004) {
        bodyMat.metalness = THREE.MathUtils.lerp(bodyMat.metalness, targetMetalness, alpha);
        bodyMat.roughness = THREE.MathUtils.lerp(bodyMat.roughness, targetRoughness, alpha);
        bodyMat.clearcoat = THREE.MathUtils.lerp(bodyMat.clearcoat, targetClearcoat, alpha);
        bodyMat.clearcoatRoughness = THREE.MathUtils.lerp(
          bodyMat.clearcoatRoughness,
          targetClearcoatRough,
          alpha,
        );
        bodyMat.iridescence = THREE.MathUtils.lerp(bodyMat.iridescence, targetIridescence, alpha);
        bodyMat.envMapIntensity = THREE.MathUtils.lerp(
          bodyMat.envMapIntensity,
          targetEnvIntensity,
          alpha,
        );
        needsAnotherFrame = true;
      } else {
        bodyMat.metalness = targetMetalness;
        bodyMat.roughness = targetRoughness;
        bodyMat.clearcoat = targetClearcoat;
        bodyMat.clearcoatRoughness = targetClearcoatRough;
        bodyMat.iridescence = targetIridescence;
        bodyMat.envMapIntensity = targetEnvIntensity;
      }

      // 2. Caliper smooth transition
      _targetCaliper.set(s.caliperHex);
      if (
        Math.abs(car.materials.caliper.color.r - _targetCaliper.r) +
          Math.abs(car.materials.caliper.color.g - _targetCaliper.g) +
          Math.abs(car.materials.caliper.color.b - _targetCaliper.b) >
        0.003
      ) {
        car.materials.caliper.color.lerp(_targetCaliper, alpha);
        needsAnotherFrame = true;
      } else {
        car.materials.caliper.color.copy(_targetCaliper);
      }

      // 3. Lighting Mood & Studio Arch Color Transition
      const mood = LIGHTING_MOODS.find((m) => m.id === s.lightingMood) ?? LIGHTING_MOODS[0];
      _targetKey.set(mood.keyColor);
      _targetRim.set(mood.rimColor);
      _targetArch.set(mood.archColor);

      keyLight.color.lerp(_targetKey, alpha);
      rimLight.color.lerp(_targetRim, alpha);
      studio.archGlowMaterial.emissive.lerp(_targetArch, alpha);
      studio.archGlowMaterial.color.lerp(_targetArch, alpha);
      studio.floorRingMaterial.emissive.lerp(_targetArch, alpha);
      studio.floorRingMaterial.color.lerp(_targetArch, alpha);
      renderer.toneMappingExposure = THREE.MathUtils.lerp(
        renderer.toneMappingExposure,
        mood.exposure,
        alpha,
      );

      // 4. Camera Choreography (Scroll-driven or Preset-driven; yields immediately to manual OrbitControls)
      if (cameraTransitionActiveRef.current) {
        let goalFov = 38;
        let targetCarRot = -0.22;

        if (s.scrollControlActive) {
          const scrollCam = evaluateScrollCamera(s.scrollProgress);
          _camGoalPos.set(...scrollCam.position);
          _camGoalTarget.set(...scrollCam.target);
          goalFov = scrollCam.fov;
          targetCarRot = scrollCam.carRotationY;
        } else {
          const preset = getCameraPresetById(s.cameraPreset);
          _camGoalPos.set(...preset.position);
          _camGoalTarget.set(...preset.target);
          goalFov = preset.fov;
          targetCarRot = -0.22;
        }

        const isPortrait = camera.aspect < 0.85;
        if (isPortrait) {
          _camGoalTarget.x = 0;
          goalFov += 14;
        }

        const camAlpha = isSoftwareGl ? 1.0 : 1 - Math.exp(-5.5 * dt);
        camera.position.lerp(_camGoalPos, camAlpha);
        controls.target.lerp(_camGoalTarget, camAlpha);
        car.group.rotation.y = THREE.MathUtils.lerp(car.group.rotation.y, targetCarRot, camAlpha);

        if (Math.abs(camera.fov - goalFov) > 0.08) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, goalFov, camAlpha);
          camera.updateProjectionMatrix();
        }

        const posDist = camera.position.distanceTo(_camGoalPos);
        const tgtDist = controls.target.distanceTo(_camGoalTarget);
        const rotDist = Math.abs(car.group.rotation.y - targetCarRot);
        if (posDist < 0.015 && tgtDist < 0.015 && rotDist < 0.008) {
          camera.position.copy(_camGoalPos);
          controls.target.copy(_camGoalTarget);
          car.group.rotation.y = targetCarRot;
          camera.fov = goalFov;
          camera.updateProjectionMatrix();
          cameraTransitionActiveRef.current = false;
        } else {
          needsAnotherFrame = true;
        }
      }

      // 5. Subtle sculptural ambient float & GPU auto-turntable
      controls.autoRotate = !isSoftwareGl && s.autoRotate && !s.scrollControlActive;
      if (!isSoftwareGl) {
        studio.sculptures[0].position.y = Math.sin(elapsedTotal * 0.7) * 0.08;
        studio.sculptures[1].position.y = Math.cos(elapsedTotal * 0.55) * 0.06;
        studio.sculptures[2].rotation.y += dt * 0.32;
        studio.sculptures[2].rotation.x += dt * 0.14;
        if (controls.autoRotate) {
          needsAnotherFrame = true;
        }
      }

      controls.update();
      return needsAnotherFrame;
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
        lastTimestamp = now;
        renderDirty = false;

        const keepAnimating = stepSimulation(dt);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || keepAnimating)) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };

    triggerRenderRef.current = requestRender;

    const handleControlStart = () => {
      cameraTransitionActiveRef.current = false;
      stateRef.current.onUserOrbitStart?.();
    };

    const handleControlChange = () => {
      requestRender();
    };

    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);

    let lastW = width;
    let lastH = height;

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 0.75 : Math.min(window.devicePixelRatio, 2));
      stepSimulation(0.016);
      renderer.render(scene, camera);
      requestRender();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Paint the initial frame immediately so first paint is never blank
    stepSimulation(0.016);
    renderer.render(scene, camera);
    setWebglReady(true);
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      car.dispose();
      studio.dispose();
      envTarget.dispose();
      renderer.dispose();
      triggerRenderRef.current = null;
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        data-testid="vantrex-3d-fallback"
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B0D12] via-[#13161E] to-[#06070A] p-8 text-center"
      >
        <div
          className="h-44 w-44 rounded-full opacity-35 blur-3xl"
          style={{ backgroundColor: activeWrap?.overrideHex ?? paint.hex }}
        />
        <p className="relative z-10 font-display text-3xl font-bold italic tracking-wide text-white">
          VANTREX APEX GT STUDIO
        </p>
        <p className="relative z-10 mt-2 max-w-md text-sm text-slate-400">
          Active Finish: <span className="font-semibold text-white">{activeWrap?.name ?? paint.name}</span> — WebGL hardware acceleration is disabled on this device.
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="vantrex-3d-stage"
      data-paint-id={paint.id}
      data-wrap-id={activeWrap?.id ?? 'factory-paint'}
      data-camera-preset={cameraPreset}
      data-lighting-mood={lightingMood}
      data-webgl-ready={webglReady ? 'true' : 'false'}
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
    >
      <div ref={mountRef} className="h-full w-full" />
    </div>
  );
}
