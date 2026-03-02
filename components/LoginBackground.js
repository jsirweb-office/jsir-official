import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// 粒子数とDNA螺旋のパラメータ
const PARTICLE_COUNT = 8000;
const DNA_HELIX_TURNS = 8;
const SPHERE_RADIUS = 50;

export default function LoginBackground() {
  const mountRef = useRef(null);
  const animationFrameId = useRef(null);
  const mousePositionRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const currentRotationRef = useRef({ x: 0, y: 0 });

  // マウスの動きを追跡
  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      mousePositionRef.current = { x, y };

      targetRotationRef.current.x = y * 0.3;
      targetRotationRef.current.y = x * 0.3;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Three.js シーンセットアップ
  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // 子宮全体の位置を生成
    const generateUterusPositions = () => {
      const positions = [];

      const uterusWidth = 25;
      const uterusHeight = 35;
      const uterusDepth = 15;
      const uterusParticles = Math.floor(PARTICLE_COUNT * 0.4);

      for (let i = 0; i < uterusParticles; i++) {
        const t = Math.random();
        const heightPos = t;
        const widthScale = 1 - heightPos * 0.7;
        const theta = Math.random() * Math.PI * 2;
        const r = Math.random();

        const x = Math.cos(theta) * r * uterusWidth * widthScale;
        const y = -heightPos * uterusHeight;
        const z = Math.sin(theta) * r * uterusDepth * widthScale;

        positions.push(new THREE.Vector3(x, y, z));
      }

      // 左右の卵巣
      const ovaryParticles = Math.floor(PARTICLE_COUNT * 0.25);
      const ovaryRadius = [8, 6, 5];
      const follicleRadius = 2;
      const folliclesPerOvary = 6;

      const leftOvaryCenter = new THREE.Vector3(-35, 10, 0);
      for (let i = 0; i < ovaryParticles / 2; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = Math.cbrt(Math.random());

        const x = leftOvaryCenter.x + ovaryRadius[0] * r * Math.sin(phi) * Math.cos(theta);
        const y = leftOvaryCenter.y + ovaryRadius[1] * r * Math.sin(phi) * Math.sin(theta);
        const z = leftOvaryCenter.z + ovaryRadius[2] * r * Math.cos(phi);

        positions.push(new THREE.Vector3(x, y, z));
      }

      for (let i = 0; i < folliclesPerOvary; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        const baseX = leftOvaryCenter.x + ovaryRadius[0] * Math.sin(phi) * Math.cos(theta);
        const baseY = leftOvaryCenter.y + ovaryRadius[1] * Math.sin(phi) * Math.sin(theta);
        const baseZ = leftOvaryCenter.z + ovaryRadius[2] * Math.cos(phi);

        for (let j = 0; j < 10; j++) {
          const fTheta = Math.random() * Math.PI * 2;
          const fPhi = Math.acos(2 * Math.random() - 1);
          const fR = follicleRadius * Math.cbrt(Math.random());

          const x = baseX + fR * Math.sin(fPhi) * Math.cos(fTheta);
          const y = baseY + fR * Math.sin(fPhi) * Math.sin(fTheta);
          const z = baseZ + fR * Math.cos(fPhi);

          positions.push(new THREE.Vector3(x, y, z));
        }
      }

      const rightOvaryCenter = new THREE.Vector3(35, 10, 0);
      for (let i = 0; i < ovaryParticles / 2; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = Math.cbrt(Math.random());

        const x = rightOvaryCenter.x + ovaryRadius[0] * r * Math.sin(phi) * Math.cos(theta);
        const y = rightOvaryCenter.y + ovaryRadius[1] * r * Math.sin(phi) * Math.sin(theta);
        const z = rightOvaryCenter.z + ovaryRadius[2] * r * Math.cos(phi);

        positions.push(new THREE.Vector3(x, y, z));
      }

      for (let i = 0; i < folliclesPerOvary; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        const baseX = rightOvaryCenter.x + ovaryRadius[0] * Math.sin(phi) * Math.cos(theta);
        const baseY = rightOvaryCenter.y + ovaryRadius[1] * Math.sin(phi) * Math.sin(theta);
        const baseZ = rightOvaryCenter.z + ovaryRadius[2] * Math.cos(phi);

        for (let j = 0; j < 10; j++) {
          const fTheta = Math.random() * Math.PI * 2;
          const fPhi = Math.acos(2 * Math.random() - 1);
          const fR = follicleRadius * Math.cbrt(Math.random());

          const x = baseX + fR * Math.sin(fPhi) * Math.cos(fTheta);
          const y = baseY + fR * Math.sin(fPhi) * Math.sin(fTheta);
          const z = baseZ + fR * Math.cos(fPhi);

          positions.push(new THREE.Vector3(x, y, z));
        }
      }

      const tubeParticles = Math.floor(PARTICLE_COUNT * 0.075);
      for (let i = 0; i < tubeParticles; i++) {
        const t = i / tubeParticles;
        const x = -25 - t * 10 + Math.sin(t * Math.PI) * 5;
        const y = 15 - t * 5 + Math.cos(t * Math.PI * 2) * 3;
        const z = (Math.random() - 0.5) * 3;

        positions.push(new THREE.Vector3(x, y, z));
      }

      for (let i = 0; i < tubeParticles; i++) {
        const t = i / tubeParticles;
        const x = 25 + t * 10 - Math.sin(t * Math.PI) * 5;
        const y = 15 - t * 5 + Math.cos(t * Math.PI * 2) * 3;
        const z = (Math.random() - 0.5) * 3;

        positions.push(new THREE.Vector3(x, y, z));
      }

      while (positions.length < PARTICLE_COUNT) {
        const theta = Math.random() * Math.PI * 2;
        const r = 20 + Math.random() * 30;
        const x = Math.cos(theta) * r;
        const y = (Math.random() - 0.5) * 40;
        const z = Math.sin(theta) * r * 0.5;

        positions.push(new THREE.Vector3(x, y, z));
      }

      return positions;
    };

    // 球体の位置を生成
    const generateSpherePositions = () => {
      const positions = [];
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const angleIncrement = Math.PI * 2 * goldenRatio;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const t = i / PARTICLE_COUNT;
        const inclination = Math.acos(1 - 2 * t);
        const azimuth = angleIncrement * i;

        const radius = SPHERE_RADIUS + (Math.random() - 0.5) * 5;
        const x = radius * Math.sin(inclination) * Math.cos(azimuth);
        const y = radius * Math.sin(inclination) * Math.sin(azimuth);
        const z = radius * Math.cos(inclination);

        positions.push(new THREE.Vector3(x, y, z));
      }

      return positions;
    };

    // DNA二重螺旋の位置を生成
    const generateDNAPositions = () => {
      const positions = [];
      const helixRadius = 25;
      const helixLength = 100;
      const particlesPerStrand = Math.floor(PARTICLE_COUNT / 2);

      for (let i = 0; i < particlesPerStrand; i++) {
        const t = i / particlesPerStrand;
        const angle = t * Math.PI * 2 * DNA_HELIX_TURNS;
        const x = (t - 0.5) * helixLength;

        const y1 = Math.cos(angle) * helixRadius;
        const z1 = Math.sin(angle) * helixRadius;
        positions.push(new THREE.Vector3(x, y1, z1));

        const y2 = Math.cos(angle + Math.PI) * helixRadius;
        const z2 = Math.sin(angle + Math.PI) * helixRadius;
        positions.push(new THREE.Vector3(x, y2, z2));
      }

      return positions;
    };

    // シーン設定
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000510);
    scene.fog = new THREE.FogExp2(0x000510, 0.002);

    const camera = new THREE.PerspectiveCamera(
      75,
      currentMount.clientWidth / currentMount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 80;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    currentMount.appendChild(renderer.domElement);

    // 粒子システムの作成
    const geometry = new THREE.BufferGeometry();

    const uterusPositions = generateUterusPositions();
    const spherePositions = generateSpherePositions();
    const dnaPositions = generateDNAPositions();

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const pos = uterusPositions[i];
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y;
      positions[i * 3 + 2] = pos.z;

      const colorChoice = Math.random();
      if (colorChoice > 0.9) {
        colors[i * 3] = 0.9 + Math.random() * 0.1;
        colors[i * 3 + 1] = 0.3 + Math.random() * 0.2;
        colors[i * 3 + 2] = 0.5 + Math.random() * 0.3;
      } else {
        colors[i * 3] = 0.3 + Math.random() * 0.3;
        colors[i * 3 + 1] = 0.6 + Math.random() * 0.3;
        colors[i * 3 + 2] = 0.9 + Math.random() * 0.1;
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    const ambientLight = new THREE.AmbientLight(0x4488ff, 0.3);
    scene.add(ambientLight);

    // 粒子の位置を更新
    const updateParticlePositions = (progress, morphState) => {
      const posArray = geometry.attributes.position.array;

      let sourcePos, targetPos;

      if (morphState === 0) {
        sourcePos = uterusPositions;
        targetPos = spherePositions;
      } else if (morphState === 1) {
        sourcePos = spherePositions;
        targetPos = dnaPositions;
      } else {
        sourcePos = dnaPositions;
        targetPos = uterusPositions;
      }

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const src = sourcePos[i];
        const tgt = targetPos[i];

        if (!src || !tgt) continue;

        const eased = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        posArray[i * 3] = src.x + (tgt.x - src.x) * eased;
        posArray[i * 3 + 1] = src.y + (tgt.y - src.y) * eased;
        posArray[i * 3 + 2] = src.z + (tgt.z - src.z) * eased;
      }

      geometry.attributes.position.needsUpdate = true;
    };

    const clock = new THREE.Clock();

    // アニメーションループ
    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.05;
      currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.05;

      particleSystem.rotation.x = currentRotationRef.current.x;
      particleSystem.rotation.y += 0.001;
      particleSystem.rotation.y += currentRotationRef.current.y * 0.01;

      const cycleTime = elapsedTime % 12;

      let morphState, morphProgress;
      if (cycleTime < 4) {
        morphState = 0;
        morphProgress = cycleTime / 4;
      } else if (cycleTime < 8) {
        morphState = 1;
        morphProgress = (cycleTime - 4) / 4;
      } else {
        morphState = 2;
        morphProgress = (cycleTime - 8) / 4;
      }

      updateParticlePositions(morphProgress, morphState);

      const targetFov = 75 + mousePositionRef.current.y * 10;
      camera.fov += (targetFov - camera.fov) * 0.05;
      camera.updateProjectionMatrix();

      renderer.render(scene, camera);
    };

    animate();

    // リサイズ対応
    const handleResize = () => {
      const width = currentMount.clientWidth;
      const height = currentMount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // クリーンアップ
    return () => {
      cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
