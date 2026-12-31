import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || window.innerWidth < 768) return;

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const createGear = (radius: number, teeth: number, thickness: number, color: number) => {
      const gearGroup = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color,
        metalness: 0.65,
        roughness: 0.28,
      });

      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, thickness, teeth * 2),
        mat
      );
      body.rotation.x = Math.PI / 2;
      gearGroup.add(body);

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.32, radius * 0.32, thickness + 0.12, 24),
        new THREE.MeshStandardMaterial({ color: 0x062b4f, metalness: 0.8, roughness: 0.2 })
      );
      hub.rotation.x = Math.PI / 2;
      gearGroup.add(hub);

      const toothGeo = new THREE.BoxGeometry(radius * 0.22, radius * 0.26, thickness);
      for (let i = 0; i < teeth; i++) {
        const angle = (i / teeth) * Math.PI * 2;
        const tooth = new THREE.Mesh(toothGeo, mat);
        tooth.position.set(
          Math.cos(angle) * (radius + radius * 0.08),
          Math.sin(angle) * (radius + radius * 0.08),
          0
        );
        tooth.rotation.z = angle;
        gearGroup.add(tooth);
      }

      return gearGroup;
    };

    const assembly = new THREE.Group();

    const mainGear = createGear(1.05, 10, 0.28, 0x0b8a52);
    mainGear.position.set(-0.45, -0.1, 0);
    assembly.add(mainGear);

    const sideGear = createGear(0.68, 8, 0.28, 0x4cd483);
    sideGear.position.set(1.22, 0.52, 0.05);
    assembly.add(sideGear);

    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.025, 12, 80),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.45,
        metalness: 0.5,
        roughness: 0.2,
      })
    );
    orbitRing.rotation.x = 1.1;
    assembly.add(orbitRing);

    scene.add(assembly);

    scene.add(new THREE.AmbientLight(0xffffff, 1.0));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x4cd483, 1.5);
    rimLight.position.set(-4, -2, 4);
    scene.add(rimLight);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      mainGear.rotation.z += 0.008;
      sideGear.rotation.z -= 0.01;
      orbitRing.rotation.z += 0.004;

      assembly.rotation.y += (pointer.x * 0.42 - assembly.rotation.y) * 0.05;
      assembly.rotation.x += (pointer.y * 0.28 - assembly.rotation.x) * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none w-60 h-60 lg:w-72 lg:h-72"
    />
  );
}
