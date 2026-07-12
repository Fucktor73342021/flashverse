import { useEffect, useRef } from "react";
import * as THREE from "three";
// @ts-ignore
import { MeshLine, MeshLineMaterial } from "three.meshline";

export default function HeartCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let renderer: THREE.WebGLRenderer;
    let heartMesh: THREE.Points;
    let lines: {
      mesh: THREE.Mesh;
      speed: number;
      rotationSpeed: number;
    }[] = [];
    const mouse = new THREE.Vector2(-1, -1);
    let animId: number;

    const ANIMATION_SPEED = 1.0;
    const lineCount = window.innerWidth < 768 ? 100 : 200;
    const goldColors = [
      0xc8a96e, 0xe0c998, 0x8a7a5a, 0xd4c9a8, 0xa09060,
    ];

    function getHeartPosition(angle: number): THREE.Vector2 {
      const x = 16 * Math.pow(Math.sin(angle), 3);
      const y =
        13 * Math.cos(angle) -
        5 * Math.cos(2 * angle) -
        2 * Math.cos(3 * angle) -
        Math.cos(4 * angle);
      return new THREE.Vector2(x, y);
    }

    function init() {
      scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x0f0f0f, 0, 300);

      camera = new THREE.PerspectiveCamera(
        50,
        window.innerWidth / window.innerHeight,
        1,
        1000
      );
      camera.position.set(0, 0, 12);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x0f0f0f, 1);
      renderer.shadowMap.enabled = true;

      containerRef.current!.appendChild(renderer.domElement);
    }

    function createHeart() {
      // dispose existing
      lines.forEach((l) => {
        scene.remove(l.mesh);
        const mat = l.mesh.material as any;
        if (mat.uniforms && mat.uniforms.dashArray) {
          mat.uniforms.dashArray.value = null;
        }
        l.mesh.geometry.dispose();
        mat.dispose();
      });
      lines = [];
      if (heartMesh) {
        scene.remove(heartMesh);
        heartMesh.geometry.dispose();
        (heartMesh.material as THREE.Material).dispose();
      }

      const curvePoints: THREE.Vector2[] = [];
      const points3D: THREE.Vector3[] = [];
      for (let i = 0; i <= 100; i++) {
        const p2 = getHeartPosition((i * Math.PI * 2) / 100);
        curvePoints.push(p2);
        points3D.push(new THREE.Vector3(p2.x, p2.y, 0));
      }
      const curve = new THREE.SplineCurve(curvePoints);

      for (let i = 0; i < lineCount; i++) {
        const pt = curve.getPoint(Math.random());
        const nbrOfPoints = 2 + Math.floor(Math.random() * 6);
        const linePoints: THREE.Vector3[] = [];
        linePoints.push(new THREE.Vector3(pt.x, pt.y, 0));

        for (let j = 1; j < nbrOfPoints; j++) {
          const prev = linePoints[j - 1];
          linePoints.push(
            new THREE.Vector3(
              prev.x + (Math.random() - 0.5) * 0.4,
              prev.y + (Math.random() - 0.5) * 0.4,
              prev.z + (Math.random() - 0.5) * 0.4
            )
          );
        }

        const geometry = new THREE.BufferGeometry().setFromPoints(linePoints);
        const line = new MeshLine();
        line.setGeometry(geometry);

        const dashArray = 2;
        const dashRatio = 0.99;
        const lineColor =
          goldColors[Math.floor(Math.random() * goldColors.length)];

        const material = new MeshLineMaterial({
          lineWidth: 0.04,
          dashArray,
          dashOffset: 0,
          dashRatio,
          opacity: 1,
          transparent: true,
          depthWrite: false,
          color: new THREE.Color(lineColor),
        });

        const mesh = new THREE.Mesh(line.geometry, material);
        mesh.position.x = -0.5;
        scene.add(mesh);

        lines.push({
          mesh,
          speed: 0.003 + Math.random() * 0.005,
          rotationSpeed: (Math.random() - 0.5) * 0.002,
        });
      }

      // Solid heart core
      const heartGeometry = new THREE.BufferGeometry().setFromPoints(points3D);
      const heartMaterial = new THREE.PointsMaterial({
        color: 0xc8a96e,
        size: 0.12,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
      });
      heartMesh = new THREE.Points(heartGeometry, heartMaterial);
      scene.add(heartMesh);
    }

    function update() {
      animId = requestAnimationFrame(update);

      const time = performance.now() * 0.001 * ANIMATION_SPEED;
      const scrollSpeed = (window as any).__scrollSpeed || 0;
      const flutter = 1 + scrollSpeed * 2;

      const mx = (mouse.x + 1) * 0.5;
      const my = (mouse.y + 1) * 0.5;

      const windX =
        (Math.sin(time * 0.7) + Math.sin(mx * Math.PI)) * 0.3;
      const windY =
        (Math.cos(time * 0.5) + Math.sin(my * Math.PI)) * 0.3;

      if (heartMesh) {
        heartMesh.rotation.y = time * 0.2;
        heartMesh.rotation.x = Math.sin(time * 0.3) * 0.1;
      }

      lines.forEach((line) => {
        const mat = line.mesh.material as any;
        mat.uniforms.dashOffset.value -= line.speed * flutter;
        if (mat.uniforms.dashOffset.value < 0) {
          mat.uniforms.dashOffset.value = 1;
        }

        line.mesh.rotation.y = windX + time * line.rotationSpeed;
        line.mesh.rotation.x = windY;
        line.mesh.rotation.z =
          Math.sin(time + line.mesh.id) * 0.1 * flutter;
      });

      renderer.render(scene, camera);
    }

    function onMouseMove(e: MouseEvent) {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }

    init();
    createHeart();
    update();

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);

      lines.forEach((l) => {
        scene.remove(l.mesh);
        l.mesh.geometry.dispose();
        (l.mesh.material as THREE.Material).dispose();
      });
      lines = [];

      if (heartMesh) {
        scene.remove(heartMesh);
        heartMesh.geometry.dispose();
        (heartMesh.material as THREE.Material).dispose();
      }

      renderer.dispose();
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    />
  );
}
