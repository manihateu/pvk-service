"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type Props = {
  progress: MotionValue<number>;
  onReady?: () => void;
  onFail?: () => void;
};

type Part = {
  object: THREE.Object3D;
  start: THREE.Vector3;
  end: THREE.Vector3;
  startQuat: THREE.Quaternion;
  endQuat: THREE.Quaternion;
  window: [number, number];
};

// Смещение, которое переводит деталь из положения в модели в собранное.
// Посчитано по посадочным плоскостям: заглушка встаёт в левый отвод,
// коробка — в правый отвод тройника.
const DELTA: Record<string, [number, number, number]> = {
  lid: [0.06, -0.4375, 0.187],
  cool_box1: [0.02, -0.3095, 0.0325],
  main_vent: [0, 0, 0],
};

// Окна анимации по общему прогрессу сборки.
const WINDOW: Record<string, [number, number]> = {
  main_vent: [0, 1],
  cool_box1: [0.14, 0.6],
  lid: [0.54, 0.95],
};

// Небольшой наклон в разобранном состоянии, чтобы детали «ожили».
const TILT: Record<string, [number, number, number]> = {
  lid: [0.1, -0.32, -0.24],
  cool_box1: [-0.06, 0.26, 0.1],
  main_vent: [0, 0, 0],
};

const EXPLODE = 1.55;

function smooth(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

export function VentScene({ progress, onReady, onFail }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readyRef = useRef(onReady);
  const failRef = useRef(onFail);

  useEffect(() => {
    readyRef.current = onReady;
    failRef.current = onFail;
  }, [onReady, onFail]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      failRef.current?.();
      return;
    }

    let disposed = false;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 40);
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envTexture = pmrem.fromScene(room, 0.03).texture;
    scene.environment = envTexture;

    const hemi = new THREE.HemisphereLight(0xffffff, 0xdfe3ea, 0.55);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.015;
    scene.add(key);
    scene.add(key.target);

    const fill = new THREE.DirectionalLight(0xffffff, 0.5);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffffff, 1.1);
    rim.position.set(-2.5, 2.4, -4);
    scene.add(rim);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let parts: Part[] = [];
    let current = reduce ? 1 : Math.min(1, Math.max(0, progress.get()));
    let target = current;
    let startCenter = new THREE.Vector3();
    let finalCenter = new THREE.Vector3();
    let startRadius = 0.6;
    let finalRadius = 0.6;
    let visible = true;
    let last = performance.now();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const unsubscribe = progress.on("change", (value) => {
      target = Math.min(1, Math.max(0, value));
    });
    if (reduce) target = 1;

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const fitDistance = (radius: number, zoom: number) => {
      const vHalf = THREE.MathUtils.degToRad(camera.fov) / 2;
      const hHalf = Math.atan(Math.tan(vHalf) * camera.aspect);
      return (radius / Math.sin(Math.min(vHalf, hHalf))) * zoom;
    };

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      "/models/vent.glb",
      (gltf) => {
        if (disposed) return;

        const root = gltf.scene;
        root.updateMatrixWorld(true);

        const endPos = new Map<string, THREE.Vector3>();
        const endQuat = new Map<string, THREE.Quaternion>();

        for (const name of Object.keys(DELTA)) {
          const object = root.getObjectByName(name);
          if (!object) continue;
          const delta = new THREE.Vector3(...DELTA[name]);
          const end = object.position.clone().add(delta);
          endPos.set(name, end);
          endQuat.set(name, object.quaternion.clone());
        }

        // Считаем габариты собранного состояния.
        for (const name of endPos.keys()) {
          const object = root.getObjectByName(name);
          if (object) object.position.copy(endPos.get(name)!);
        }
        root.updateMatrixWorld(true);
        const finalBox = new THREE.Box3().setFromObject(root);
        const finalSphere = finalBox.getBoundingSphere(new THREE.Sphere());

        // И габариты разобранного состояния.
        const startPos = new Map<string, THREE.Vector3>();
        for (const name of endPos.keys()) {
          const object = root.getObjectByName(name);
          if (!object) continue;
          const delta = new THREE.Vector3(...DELTA[name]);
          const start = endPos.get(name)!.clone().sub(delta.multiplyScalar(EXPLODE));
          startPos.set(name, start);
          object.position.copy(start);
        }
        root.updateMatrixWorld(true);
        const startBox = new THREE.Box3().setFromObject(root);
        const startSphere = startBox.getBoundingSphere(new THREE.Sphere());

        finalCenter = finalSphere.center.clone();
        startCenter = startSphere.center.clone();
        finalRadius = finalSphere.radius;
        startRadius = startSphere.radius;

        // Центрируем модель на pivot, чтобы вращение шло вокруг её центра.
        pivot.position.copy(finalCenter);
        root.position.sub(finalCenter);
        pivot.add(root);

        root.traverse((object) => {
          if (!(object instanceof THREE.Mesh)) return;
          object.castShadow = true;
          object.receiveShadow = true;
          const material = object.material as THREE.MeshStandardMaterial;
          if (material) {
            material.envMapIntensity = 0.72;
            material.needsUpdate = true;
          }
        });

        const names = Object.keys(DELTA);
        parts = names
          .map((name) => {
            const object = root.getObjectByName(name);
            const start = startPos.get(name);
            const end = endPos.get(name);
            if (!object || !start || !end) return null;

            const endQ = endQuat.get(name)!.clone();
            const tilt = new THREE.Quaternion().setFromEuler(
              new THREE.Euler(...TILT[name]),
            );
            const startQ = endQ.clone().multiply(tilt);

            object.position.copy(start);
            object.quaternion.copy(startQ);

            return {
              object,
              start,
              end,
              startQuat: startQ,
              endQuat: endQ,
              window: WINDOW[name],
            };
          })
          .filter((part): part is Part => part !== null);

        // Мягкая тень-контакт под собранной моделью.
        const shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(6, 6),
          new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.16 }),
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.set(finalCenter.x, finalBox.min.y - 0.002, finalCenter.z);
        shadow.receiveShadow = true;
        scene.add(shadow);

        key.position.set(finalCenter.x + 2.2, finalCenter.y + 3.1, finalCenter.z + 2.4);
        key.target.position.copy(finalCenter);
        key.shadow.camera.left = -1.15;
        key.shadow.camera.right = 1.15;
        key.shadow.camera.top = 1.35;
        key.shadow.camera.bottom = -1.05;
        key.shadow.camera.near = 0.4;
        key.shadow.camera.far = 8;
        key.shadow.camera.updateProjectionMatrix();

        fill.position.set(finalCenter.x - 3, finalCenter.y + 1.8, finalCenter.z + 1.5);
        fill.target.position.copy(finalCenter);
        scene.add(fill.target);

        readyRef.current?.();
      },
      undefined,
      () => {
        if (!disposed) failRef.current?.();
      },
    );

    const loop = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      current = reduce ? target : THREE.MathUtils.damp(current, target, 9, dt);
      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.tx, 5, dt);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.ty, 5, dt);

      const eased = smooth(current);

      for (const part of parts) {
        const span = Math.max(0.0001, part.window[1] - part.window[0]);
        const local = smooth((current - part.window[0]) / span);
        part.object.position.lerpVectors(part.start, part.end, local);
        part.object.quaternion.slerpQuaternions(
          part.startQuat,
          part.endQuat,
          local,
        );
      }

      pivot.rotation.y =
        THREE.MathUtils.lerp(-0.42, 0.16, eased) + pointer.x * 0.14;
      pivot.rotation.x = pointer.y * 0.05;

      const center = new THREE.Vector3().lerpVectors(
        startCenter,
        finalCenter,
        eased,
      );
      const radius = THREE.MathUtils.lerp(startRadius, finalRadius, eased);
      // В разобранном виде даём запас по краям, к финалу приближаем камеру.
      const zoom = THREE.MathUtils.lerp(
        1.06,
        0.82,
        smooth((eased - 0.45) / 0.55),
      );
      const distance = fitDistance(radius, zoom);
      const azimuth =
        THREE.MathUtils.lerp(-0.52, 0.28, eased) + pointer.x * 0.16;
      const elevation = THREE.MathUtils.lerp(0.33, 0.2, eased) + pointer.y * 0.06;
      const dir = new THREE.Vector3(
        Math.sin(azimuth) * Math.cos(elevation),
        Math.sin(elevation),
        Math.cos(azimuth) * Math.cos(elevation),
      );

      camera.position.copy(center).addScaledVector(dir, distance);
      camera.lookAt(center);

      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        renderer.setAnimationLoop(visible ? loop : null);
        if (visible) last = performance.now();
      },
      { threshold: 0 },
    );
    observer.observe(container);
    renderer.setAnimationLoop(loop);

    return () => {
      disposed = true;
      unsubscribe();
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      renderer.setAnimationLoop(null);

      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry?.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        for (const material of materials) {
          if (!material) continue;
          for (const value of Object.values(material)) {
            if (value instanceof THREE.Texture) value.dispose();
          }
          material.dispose();
        }
      });
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [progress]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <canvas
        ref={canvasRef}
        className="block h-full w-full touch-pan-y"
        aria-label="Трёхмерная сборка вентиляционного узла"
        role="img"
      />
    </div>
  );
}
