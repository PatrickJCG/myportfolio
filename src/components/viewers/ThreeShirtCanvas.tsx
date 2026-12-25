import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ShirtColorKey } from '../../types';
import { SHIRT_COLORWAYS } from '../../constants/shirtColorways';

export type CameraPreset = 'front' | 'three-quarter' | 'closeup';
export type PrintFinish = 'matte' | 'satin' | 'puff';

export interface ThreeShirtCanvasProps {
  artworkUrl: string;
  color: ShirtColorKey;
  printFinish?: PrintFinish;
  autoRotate?: boolean;
  enableOrbit?: boolean;
  enableDragSpin?: boolean;
  /** Scroll-driven Y rotation in radians (read from a mutable ref for zero re-renders) */
  scrollAngleYRef?: { current: number };
  /** Scroll-driven X pitch in radians (read from a mutable ref for zero re-renders) */
  scrollTiltXRef?: { current: number };
  cameraPreset?: CameraPreset;
  /** Increment to re-trigger smooth camera preset tween even if preset name matches */
  cameraTrigger?: number;
  className?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Module-level shared caches (instant swaps across chapters & modal opens)
// ─────────────────────────────────────────────────────────────────────────────
const MODEL_URL = '/models/shirt_baked.glb';
interface ProcessedArtwork {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
}
let cachedGltfPromise: Promise<THREE.Mesh> | null = null;
const cachedArtworkCanvases = new Map<string, Promise<ProcessedArtwork>>();
let cachedShadowCanvas: HTMLCanvasElement | null = null;
let cachedPuffBumpCanvas: HTMLCanvasElement | null = null;

function loadShirtMeshTemplate(): Promise<THREE.Mesh> {
  if (!cachedGltfPromise) {
    const loader = new GLTFLoader();
    cachedGltfPromise = loader.loadAsync(MODEL_URL).then((gltf) => {
      let found: THREE.Mesh | null = null;
      gltf.scene.traverse((obj) => {
        if (!found && (obj as THREE.Mesh).isMesh) {
          found = obj as THREE.Mesh;
        }
      });
      if (!found) throw new Error('No mesh found inside shirt_baked.glb');
      return found;
    });
  }
  return cachedGltfPromise;
}

function loadArtworkCanvas(url: string): Promise<ProcessedArtwork> {
  const existing = cachedArtworkCanvases.get(url);
  if (existing) return existing;

  const promise = new Promise<ProcessedArtwork>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const natW = img.naturalWidth || 512;
      const natH = img.naturalHeight || 512;
      const maxDim = 1536;
      const scale = Math.min(1, maxDim / Math.max(natW, natH));
      const w = Math.max(1, Math.round(natW * scale));
      const h = Math.max(1, Math.round(natH * scale));

      // Step 1: fast 256px-max probe canvas to detect tight non-transparent bounding box (~36x fewer pixels)
      const probeScale = Math.min(1, 256 / Math.max(natW, natH));
      const pw = Math.max(1, Math.round(natW * probeScale));
      const ph = Math.max(1, Math.round(natH * probeScale));
      const probe = document.createElement('canvas');
      probe.width = pw;
      probe.height = ph;
      const probeCtx = probe.getContext('2d', { willReadFrequently: true });

      let minX = 0;
      let minY = 0;
      let maxX = w - 1;
      let maxY = h - 1;

      if (probeCtx) {
        probeCtx.drawImage(img, 0, 0, pw, ph);
        const data = probeCtx.getImageData(0, 0, pw, ph).data;
        let found = false;
        let bMinX = pw;
        let bMinY = ph;
        let bMaxX = 0;
        let bMaxY = 0;

        for (let y = 0; y < ph; y++) {
          const rowOffset = y * pw * 4;
          for (let x = 0; x < pw; x++) {
            if (data[rowOffset + x * 4 + 3] > 12) {
              if (x < bMinX) bMinX = x;
              if (x > bMaxX) bMaxX = x;
              if (y < bMinY) bMinY = y;
              if (y > bMaxY) bMaxY = y;
              found = true;
            }
          }
        }

        if (found) {
          const sx = natW / pw;
          const sy = natH / ph;
          minX = Math.max(0, Math.floor((bMinX - 1) * sx));
          minY = Math.max(0, Math.floor((bMinY - 1) * sy));
          maxX = Math.min(natW - 1, Math.ceil((bMaxX + 2) * sx));
          maxY = Math.min(natH - 1, Math.ceil((bMaxY + 2) * sy));
        } else {
          minX = 0;
          minY = 0;
          maxX = natW - 1;
          maxY = natH - 1;
        }
      } else {
        maxX = natW - 1;
        maxY = natH - 1;
      }

      const srcCropW = Math.max(1, maxX - minX + 1);
      const srcCropH = Math.max(1, maxY - minY + 1);
      const outScale = Math.min(1, maxDim / Math.max(srcCropW, srcCropH));
      const cropW = Math.max(1, Math.round(srcCropW * outScale));
      const cropH = Math.max(1, Math.round(srcCropH * outScale));
      // Add subtle 2% transparent safety margin so edges never clip
      const pad = Math.round(Math.max(cropW, cropH) * 0.02);

      // Step 2: render tightly cropped graphic with crisp contrast & saturation boost
      const out = document.createElement('canvas');
      out.width = cropW + pad * 2;
      out.height = cropH + pad * 2;
      const outCtx = out.getContext('2d');
      if (outCtx) {
        outCtx.filter = 'contrast(1.12) saturate(1.16)';
        outCtx.drawImage(img, minX, minY, srcCropW, srcCropH, pad, pad, cropW, cropH);
        outCtx.filter = 'none';
      }

      resolve({
        canvas: out,
        width: out.width,
        height: out.height,
      });
    };
    img.onerror = (err) => {
      cachedArtworkCanvases.delete(url);
      reject(err);
    };
    img.src = url;
  });

  cachedArtworkCanvases.set(url, promise);
  return promise;
}

function getContactShadowCanvas(): HTMLCanvasElement {
  if (cachedShadowCanvas) return cachedShadowCanvas;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  cachedShadowCanvas = canvas;
  return canvas;
}

function getPuffBumpCanvas(): HTMLCanvasElement {
  if (cachedPuffBumpCanvas) return cachedPuffBumpCanvas;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const grain = 115 + Math.floor(Math.random() * 45);
    img.data[i] = grain;
    img.data[i + 1] = grain;
    img.data[i + 2] = grain;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  cachedPuffBumpCanvas = canvas;
  return canvas;
}

// Horizontal-plane camera presets with full collar & hem breathing room
const CAMERA_PRESETS: Record<CameraPreset, THREE.Vector3> = {
  front: new THREE.Vector3(0, 0, 1.68),
  'three-quarter': new THREE.Vector3(0.92, 0, 1.38),
  closeup: new THREE.Vector3(0, 0.04, 0.96),
};

// Studio cotton albedos calibrated so white shirts show crisp 3D folds without washing out prints
const THREE_SHIRT_ALBEDO: Record<ShirtColorKey, string> = {
  white: '#C4C9C5',
  sand: '#B8AE9B',
  slate: '#222926',
  pine: '#0D251C',
  black: '#1A201E',
};

const FINISH_SETTINGS: Record<
  PrintFinish,
  { roughness: number; metalness: number; bumpScale: number }
> = {
  matte: { roughness: 1.0, metalness: 0.0, bumpScale: 0.0005 },
  satin: { roughness: 0.45, metalness: 0.04, bumpScale: 0.0008 },
  puff: { roughness: 0.35, metalness: 0.02, bumpScale: 0.0045 },
};

// Native chest print bounds verified from shirt_baked.glb bounding box:
// X: [-0.276, +0.274], Y: [-0.352, +0.261], Z: [-0.125, +0.144] (front faces +Z)
const CHEST_MAX_W = 0.285;
const CHEST_MAX_H = 0.335;
const CHEST_CENTER = new THREE.Vector3(0, 0.022, 0.115);
const CHEST_DEPTH = 0.17;

/**
 * Virtual Threads–style real-time WebGL 3D T-Shirt renderer powered by Three.js.
 * Renders the sculpted Blender mesh (/models/shirt_baked.glb) with baked fabric folds,
 * AO crevices, RoomEnvironment studio lighting, and aspect-ratio-preserving DecalGeometry prints.
 */
export function ThreeShirtCanvas({
  artworkUrl,
  color,
  printFinish = 'matte',
  autoRotate = false,
  enableOrbit = false,
  enableDragSpin = false,
  scrollAngleYRef,
  scrollTiltXRef,
  cameraPreset = 'front',
  cameraTrigger = 0,
  className = '',
}: ThreeShirtCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Refs synced cleanly into the RAF loop without rebuilding the WebGL scene
  const targetColorRef = useRef(new THREE.Color(THREE_SHIRT_ALBEDO[color] ?? SHIRT_COLORWAYS[color].base));
  const autoRotateRef = useRef(autoRotate);
  const printFinishRef = useRef<PrintFinish>(printFinish);
  const artworkUrlRef = useRef(artworkUrl);
  const cameraTargetPosRef = useRef<THREE.Vector3 | null>(null);

  const sceneStateRef = useRef<{
    shirtMesh: THREE.Mesh | null;
    shirtMat: THREE.MeshStandardMaterial | null;
    decalMesh: THREE.Mesh | null;
    decalMat: THREE.MeshStandardMaterial | null;
    decalTex: THREE.CanvasTexture | null;
    puffBumpTex: THREE.CanvasTexture | null;
    decalOpacity: number;
    maxAnisotropy: number;
    applyArtwork?: (url: string) => void;
    controls?: OrbitControls | null;
  }>({
    shirtMesh: null,
    shirtMat: null,
    decalMesh: null,
    decalMat: null,
    decalTex: null,
    puffBumpTex: null,
    decalOpacity: 1,
    maxAnisotropy: 4,
  });

  // Sync live color prop
  useEffect(() => {
    targetColorRef.current.set(THREE_SHIRT_ALBEDO[color] ?? SHIRT_COLORWAYS[color].base);
  }, [color]);

  // Sync auto-rotate toggle (front-facing pendulum sweep handled inside RAF loop)
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  // Sync print finish immediately
  useEffect(() => {
    printFinishRef.current = printFinish;
    const mat = sceneStateRef.current.decalMat;
    if (mat) {
      const cfg = FINISH_SETTINGS[printFinish];
      mat.roughness = cfg.roughness;
      mat.metalness = cfg.metalness;
      mat.bumpMap = printFinish === 'puff' ? sceneStateRef.current.puffBumpTex : null;
      mat.bumpScale = cfg.bumpScale;
      mat.needsUpdate = true;
    }
  }, [printFinish]);

  // Sync camera preset tween
  useEffect(() => {
    const presetVec = CAMERA_PRESETS[cameraPreset];
    if (presetVec) {
      cameraTargetPosRef.current = presetVec.clone();
    }
  }, [cameraPreset, cameraTrigger]);

  // Swap chest decal whenever artworkUrl changes
  useEffect(() => {
    artworkUrlRef.current = artworkUrl;
    if (sceneStateRef.current.applyArtwork) {
      sceneStateRef.current.applyArtwork(artworkUrl);
    }
  }, [artworkUrl]);

  // Main Three.js scene lifecycle (mounted once)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let isVisible = true;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.74;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    sceneStateRef.current.maxAnisotropy = maxAnisotropy;

    const scene = new THREE.Scene();

    // Soft studio softbox environment lighting (Virtual Threads look)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 25);
    camera.position.copy(CAMERA_PRESETS[cameraPreset] || CAMERA_PRESETS.front);

    // Directional side-raked studio lighting for deeper cloth folds & vivid contrast
    const hemi = new THREE.HemisphereLight('#E6ECE9', '#121A17', 0.18);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FAF9F6', 0.85);
    keyLight.position.set(2.8, 1.9, 2.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#DCE4E0', 0.22);
    fillLight.position.set(-2.5, 0.5, 2.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#DCE4E0', 0.46);
    rimLight.position.set(-2.0, 1.8, -2.8);
    scene.add(rimLight);

    const backFill = new THREE.DirectionalLight('#DCE4E0', 0.3);
    backFill.position.set(1.6, 0.6, -3.0);
    scene.add(backFill);

    // Grounded Contact Shadow (instance-owned texture for multi-context WebGL safety)
    const shadowTex = new THREE.CanvasTexture(getContactShadowCanvas());
    const puffBumpTex = new THREE.CanvasTexture(getPuffBumpCanvas());
    puffBumpTex.wrapS = THREE.RepeatWrapping;
    puffBumpTex.wrapT = THREE.RepeatWrapping;
    puffBumpTex.repeat.set(6, 6);
    sceneStateRef.current.puffBumpTex = puffBumpTex;

    const shadowGeo = new THREE.PlaneGeometry(1.15, 0.62);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -0.56, 0);
    scene.add(shadowPlane);

    // Pivot group for smooth floating, scroll rotation & drag spin
    const pivot = new THREE.Group();
    scene.add(pivot);

    // Optional front-hemisphere OrbitControls (Studio Modal — no back view)
    let controls: OrbitControls | null = null;
    let userOrbiting = false;
    if (enableOrbit) {
      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.enablePan = false;
      controls.minDistance = 0.88;
      controls.maxDistance = 2.6;
      controls.minPolarAngle = Math.PI / 2;
      controls.maxPolarAngle = Math.PI / 2;
      controls.minAzimuthAngle = -Math.PI * 0.42;
      controls.maxAzimuthAngle = Math.PI * 0.42;
      controls.autoRotate = false;
      controls.target.set(0, 0, 0);
      controls.addEventListener('start', () => {
        // User grabbed the camera — cancel any active preset tween & pause pendulum
        userOrbiting = true;
        cameraTargetPosRef.current = null;
      });
      controls.addEventListener('end', () => {
        userOrbiting = false;
      });
      sceneStateRef.current.controls = controls;
    }

    // Horizontal-only drag spin for Scroll Showcase mode (keeps page vertical scroll free)
    let dragYawOffset = 0;
    let dragging = false;
    let lastX = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (!enableDragSpin || enableOrbit) return;
      dragging = true;
      lastX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      dragYawOffset = Math.max(-0.85, Math.min(0.85, dragYawOffset + dx * 0.01));
    };
    const onPointerUp = () => {
      dragging = false;
    };

    if (enableDragSpin && !enableOrbit) {
      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
    }

    // Reusable identity-matrix mesh clone so DecalGeometry projections never skew or allocate
    let identityMesh: THREE.Mesh | null = null;

    // Helper: project a transparent PNG artwork cleanly onto the front chest mesh
    const applyArtwork = (url: string) => {
      const shirtMesh = sceneStateRef.current.shirtMesh;
      if (!shirtMesh || !url) return;

      const requestedUrl = url;
      loadArtworkCanvas(url)
        .then((processed) => {
          if (disposed || artworkUrlRef.current !== requestedUrl) return;
          const tex = new THREE.CanvasTexture(processed.canvas);
          tex.wrapS = THREE.ClampToEdgeWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = maxAnisotropy;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = true;
          tex.needsUpdate = true;

          const aspect = processed.width / Math.max(1, processed.height);

          let decalW = CHEST_MAX_W;
          let decalH = decalW / aspect;
          if (decalH > CHEST_MAX_H) {
            decalH = CHEST_MAX_H;
            decalW = decalH * aspect;
          }

          if (!identityMesh) {
            identityMesh = new THREE.Mesh(shirtMesh.geometry);
            identityMesh.updateMatrixWorld(true);
          }
          const decalGeo = new DecalGeometry(
            identityMesh,
            CHEST_CENTER.clone(),
            new THREE.Euler(0, 0, 0),
            new THREE.Vector3(decalW, decalH, CHEST_DEPTH)
          );

          const finishCfg = FINISH_SETTINGS[printFinishRef.current];

          if (sceneStateRef.current.decalMesh) {
            shirtMesh.remove(sceneStateRef.current.decalMesh);
            sceneStateRef.current.decalMesh.geometry.dispose();
          }

          if (sceneStateRef.current.decalTex) {
            sceneStateRef.current.decalTex.dispose();
          }
          sceneStateRef.current.decalTex = tex;

          let mat = sceneStateRef.current.decalMat;
          if (!mat) {
            mat = new THREE.MeshStandardMaterial({
              map: tex,
              transparent: true,
              alphaTest: 0.03,
              opacity: 0,
              toneMapped: false,
              roughness: finishCfg.roughness,
              metalness: finishCfg.metalness,
              envMapIntensity: 0,
              bumpMap: printFinishRef.current === 'puff' ? puffBumpTex : null,
              bumpScale: finishCfg.bumpScale,
              depthTest: true,
              depthWrite: false,
              polygonOffset: true,
              polygonOffsetFactor: -4,
              polygonOffsetUnits: -4,
            });
            sceneStateRef.current.decalMat = mat;
          } else {
            mat.map = tex;
            mat.opacity = 0;
            mat.needsUpdate = true;
          }

          const decalMesh = new THREE.Mesh(decalGeo, mat);
          decalMesh.renderOrder = 2;
          shirtMesh.add(decalMesh);
          sceneStateRef.current.decalMesh = decalMesh;
          sceneStateRef.current.decalOpacity = 0;
        })
        .catch(() => {
          // Ignore individual texture errors gracefully
        });
    };

    sceneStateRef.current.applyArtwork = applyArtwork;

    // Load sculpted GLB shirt model
    loadShirtMeshTemplate()
      .then((templateMesh) => {
        if (disposed) return;

        const sourceMat = Array.isArray(templateMesh.material)
          ? (templateMesh.material[0] as THREE.MeshStandardMaterial)
          : (templateMesh.material as THREE.MeshStandardMaterial);

        // Preserve baked cloth-fold normalMap & AO crevices with sculptural contrast
        const shirtMat = new THREE.MeshStandardMaterial({
          color: targetColorRef.current.clone(),
          roughness: 0.96,
          metalness: 0.02,
          side: THREE.DoubleSide,
          normalMap: sourceMat?.normalMap ?? null,
          normalScale: new THREE.Vector2(1.25, 1.25),
          aoMap: sourceMat?.aoMap ?? null,
          aoMapIntensity: 1.0,
          envMapIntensity: 0.18,
        });

        const shirtMesh = new THREE.Mesh(templateMesh.geometry, shirtMat);
        // Ensure uv2 exists for aoMap in newer Three.js versions if needed
        if (shirtMesh.geometry.attributes.uv && !shirtMesh.geometry.attributes.uv1) {
          shirtMesh.geometry.setAttribute('uv1', shirtMesh.geometry.attributes.uv);
        }

        // Shift raw Y center so full collar & hem sit comfortably inside stage
        shirtMesh.position.set(0, 0.03, 0);
        pivot.scale.setScalar(1.48);
        pivot.add(shirtMesh);

        sceneStateRef.current.shirtMesh = shirtMesh;
        sceneStateRef.current.shirtMat = shirtMat;

        setLoading(false);
        applyArtwork(artworkUrlRef.current);
      })
      .catch((err) => {
        if (!disposed) {
          setLoadError(err?.message || 'Unable to load 3D model');
          setLoading(false);
        }
      });

    // ResizeObserver keeps canvas razor sharp at any layout change
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Smooth 60fps animation loop with true pause when off-screen or tab is hidden
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      if (disposed || !isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(animate);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Smooth fabric colorway transition
      const shirtMat = sceneStateRef.current.shirtMat;
      if (shirtMat) {
        const lerpAlpha = 1 - Math.exp(-8 * dt);
        shirtMat.color.lerp(targetColorRef.current, lerpAlpha);
      }

      // Smooth decal crossfade-in when swapping graphics
      const decalMat = sceneStateRef.current.decalMat;
      if (decalMat && sceneStateRef.current.decalOpacity < 1) {
        sceneStateRef.current.decalOpacity = Math.min(
          1,
          sceneStateRef.current.decalOpacity + dt * 5.2
        );
        decalMat.opacity = sceneStateRef.current.decalOpacity;
      }

      // Subtle living levitation
      const floatOffset = Math.sin(elapsed * 1.4) * 0.014;
      pivot.position.y = floatOffset;
      shadowPlane.scale.setScalar(1 - floatOffset * 2.2);

      // Horizontal-only left/right rotation (clamped to front/side angles — never shows blank back)
      if (!enableOrbit) {
        const targetScrollY = scrollAngleYRef?.current ?? 0;
        if (!dragging) {
          dragYawOffset *= Math.exp(-1.5 * dt);
        }
        const desiredY = Math.max(
          -0.95,
          Math.min(
            0.95,
            targetScrollY + dragYawOffset + (autoRotateRef.current ? Math.sin(elapsed * 0.85) * 0.35 : 0)
          )
        );
        const damp = 1 - Math.exp(-9 * dt);
        pivot.rotation.y += (desiredY - pivot.rotation.y) * damp;
        pivot.rotation.x = 0;
        pivot.rotation.z = 0;
      } else {
        const targetPendulum =
          autoRotateRef.current && !userOrbiting ? Math.sin(elapsed * 0.85) * 0.44 : 0;
        const damp = 1 - Math.exp(-4.5 * dt);
        pivot.rotation.y += (targetPendulum - pivot.rotation.y) * damp;
        pivot.rotation.x = 0;
        pivot.rotation.z = 0;
      }

      // Smoothly tween camera when user selects a Camera Preset pill
      if (cameraTargetPosRef.current) {
        const camDamp = 1 - Math.exp(-7 * dt);
        camera.position.lerp(cameraTargetPosRef.current, camDamp);
        if (!controls) {
          camera.lookAt(0, 0, 0);
        }
        if (camera.position.distanceTo(cameraTargetPosRef.current) < 0.01) {
          cameraTargetPosRef.current = null;
        }
      }

      if (controls) {
        controls.update();
      }

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (disposed || rafId !== 0 || !isVisible || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Pause GPU loop completely whenever off-screen
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      disposed = true;
      stopLoop();
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (enableDragSpin && !enableOrbit) {
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
      }
      controls?.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      puffBumpTex.dispose();
      if (sceneStateRef.current.decalMesh) {
        sceneStateRef.current.decalMesh.geometry.dispose();
      }
      sceneStateRef.current.decalTex?.dispose();
      sceneStateRef.current.decalMat?.dispose();
      sceneStateRef.current.shirtMat?.dispose();
      identityMesh = null;
      sceneStateRef.current.shirtMesh = null;
      sceneStateRef.current.shirtMat = null;
      sceneStateRef.current.decalMesh = null;
      sceneStateRef.current.decalMat = null;
      sceneStateRef.current.decalTex = null;
      sceneStateRef.current.puffBumpTex = null;
      sceneStateRef.current.applyArtwork = undefined;
      sceneStateRef.current.controls = null;
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [enableOrbit, enableDragSpin]);

  return (
    <div ref={containerRef} className={`relative w-full h-full ${className}`}>
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 pointer-events-none">
          <div className="w-7 h-7 rounded-none border-2 border-[#222B27] border-t-[#F2F5F3] animate-spin" />
          <span className="font-mono text-[10px] tracking-widest uppercase text-[#94A09B]">
            Loading 3D Model…
          </span>
        </div>
      )}
      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
          <span className="font-mono text-[11px] text-[#8EA49A]">{loadError}</span>
        </div>
      )}
    </div>
  );
}
