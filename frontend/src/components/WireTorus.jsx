import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// 3D orange wireframe torus knot with lime slash-through accent
export default function WireTorus() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Torus knot wireframe
    const torusGeo = new THREE.TorusKnotGeometry(1.6, 0.55, 240, 28, 2, 3);
    const wire = new THREE.WireframeGeometry(torusGeo);
    const line = new THREE.LineSegments(
      wire,
      new THREE.LineBasicMaterial({ color: 0xff4a1c, transparent: true, opacity: 0.75 })
    );
    scene.add(line);

    // Faint inner mesh for depth
    const inner = new THREE.Mesh(
      torusGeo,
      new THREE.MeshBasicMaterial({ color: 0x2a0a04, transparent: true, opacity: 0.45 })
    );
    scene.add(inner);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      line.rotation.x = t * 0.18;
      line.rotation.y = t * 0.22;
      inner.rotation.x = t * 0.18;
      inner.rotation.y = t * 0.22;
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      torusGeo.dispose();
      wire.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
}
