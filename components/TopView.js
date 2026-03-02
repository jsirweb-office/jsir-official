import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import styles from '../styles/TopView.module.css';

// 粒子数とDNA螺旋のパラメータ
const PARTICLE_COUNT = 8000;
const DNA_HELIX_TURNS = 8;
const SPHERE_RADIUS = 50;

export default function TopView() {
  const mountRef = useRef(null);
  const animationFrameId = useRef(null);
  const mousePositionRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const currentRotationRef = useRef({ x: 0, y: 0 });
  const typewriterTimeoutRef = useRef(null);

  // 手書き文字のGSAPアニメーション
  useEffect(() => {
    const textElement = document.querySelector('.handwriting-text');
    if (!textElement) return;

    const text = '40年の歴史をこれからも';
    const chars = text.split('');

    // 各文字をtspan要素として作成
    textElement.innerHTML = '';
    chars.forEach((char, index) => {
      const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      tspan.textContent = char;
      tspan.setAttribute('class', 'char');
      textElement.appendChild(tspan);
    });

    // GSAPで各文字を順番にアニメーション
    const timeline = gsap.timeline();
    timeline.from('.char', {
      opacity: 0,
      strokeDashoffset: 100,
      duration: 0.3,
      stagger: 0.15,
      ease: 'power2.out'
    });

  }, []);

  // マウスの動きを追跡
  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      mousePositionRef.current = { x, y };

      // マウスの位置に応じてカメラの目標回転を設定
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

    // JSIRテキストのピクセルデータを生成
    const generateTextPixels = (text, scale = 1) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 400;
      canvas.height = 100;

      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'white';
      ctx.font = 'bold 80px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = [];

      // ピクセルをサンプリング（密度を調整）
      const stride = 3;
      for (let y = 0; y < canvas.height; y += stride) {
        for (let x = 0; x < canvas.width; x += stride) {
          const index = (y * canvas.width + x) * 4;
          const brightness = imageData.data[index];

          if (brightness > 128) {
            pixels.push(new THREE.Vector3(
              (x - canvas.width / 2) * scale * 0.15,
              -(y - canvas.height / 2) * scale * 0.15,
              0
            ));
          }
        }
      }

      return pixels;
    };

    // 子宮全体の位置を生成（子宮本体 + 左右卵巣 + 卵管 + JSIR）
    const generateUterusPositions = () => {
      const jsirPixels = generateTextPixels('JSIR', 0.6);
      const positions = [];

      // 子宮本体（逆三角形の形状）
      const uterusWidth = 25;
      const uterusHeight = 35;
      const uterusDepth = 15;
      const uterusParticles = Math.floor((PARTICLE_COUNT - jsirPixels.length) * 0.4);

      // 子宮本体を生成（逆三角形、下部が細い）
      for (let i = 0; i < uterusParticles; i++) {
        const t = Math.random();
        const heightPos = t; // 0(上部)から1(下部)

        // 上部が広く、下部が細い形状
        const widthScale = 1 - heightPos * 0.7; // 下に行くほど細くなる
        const theta = Math.random() * Math.PI * 2;
        const r = Math.random();

        const x = Math.cos(theta) * r * uterusWidth * widthScale;
        const y = -heightPos * uterusHeight; // 上から下へ
        const z = Math.sin(theta) * r * uterusDepth * widthScale;

        positions.push(new THREE.Vector3(x, y, z));
      }

      // 左右の卵巣（楕円形、卵胞付き）
      const ovaryParticles = Math.floor((PARTICLE_COUNT - jsirPixels.length) * 0.25);
      const ovaryRadius = [8, 6, 5]; // X, Y, Z
      const follicleRadius = 2;
      const folliclesPerOvary = 6;

      // 左卵巣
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

      // 左卵巣の卵胞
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

      // 右卵巣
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

      // 右卵巣の卵胞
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

      // 左卵管（カーブした管）
      const tubeParticles = Math.floor((PARTICLE_COUNT - jsirPixels.length) * 0.075);
      for (let i = 0; i < tubeParticles; i++) {
        const t = i / tubeParticles;
        // 子宮上部から左卵巣へのカーブ
        const x = -25 - t * 10 + Math.sin(t * Math.PI) * 5;
        const y = 15 - t * 5 + Math.cos(t * Math.PI * 2) * 3;
        const z = (Math.random() - 0.5) * 3;

        positions.push(new THREE.Vector3(x, y, z));
      }

      // 右卵管（カーブした管）
      for (let i = 0; i < tubeParticles; i++) {
        const t = i / tubeParticles;
        // 子宮上部から右卵巣へのカーブ
        const x = 25 + t * 10 - Math.sin(t * Math.PI) * 5;
        const y = 15 - t * 5 + Math.cos(t * Math.PI * 2) * 3;
        const z = (Math.random() - 0.5) * 3;

        positions.push(new THREE.Vector3(x, y, z));
      }

      // JSIRテキストを背景に追加
      jsirPixels.forEach(pixel => {
        positions.push(new THREE.Vector3(pixel.x, pixel.y, pixel.z - 60));
      });

      // 残りのパーティクルをランダムに配置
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

    // 球体の位置を生成（フィボナッチ球 + JSIR）
    const generateSpherePositions = () => {
      const jsirPixels = generateTextPixels('JSIR', 0.8);
      const positions = [];
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const angleIncrement = Math.PI * 2 * goldenRatio;

      const sphereCount = PARTICLE_COUNT - jsirPixels.length;

      for (let i = 0; i < sphereCount; i++) {
        const t = i / sphereCount;
        const inclination = Math.acos(1 - 2 * t);
        const azimuth = angleIncrement * i;

        const radius = SPHERE_RADIUS + (Math.random() - 0.5) * 5;
        const x = radius * Math.sin(inclination) * Math.cos(azimuth);
        const y = radius * Math.sin(inclination) * Math.sin(azimuth);
        const z = radius * Math.cos(inclination);

        positions.push(new THREE.Vector3(x, y, z));
      }

      // JSIRテキストを球体の中心に追加
      jsirPixels.forEach(pixel => {
        positions.push(new THREE.Vector3(pixel.x, pixel.y, pixel.z));
      });

      return positions;
    };

    // DNA二重螺旋の位置を生成（横向き）
    const generateDNAPositions = () => {
      const jsirPixels = generateTextPixels('JSIR', 0.7);
      const positions = [];
      const helixRadius = 25;
      const helixLength = 100;
      const particlesPerStrand = Math.floor((PARTICLE_COUNT - jsirPixels.length) / 2);

      for (let i = 0; i < particlesPerStrand; i++) {
        const t = i / particlesPerStrand;
        const angle = t * Math.PI * 2 * DNA_HELIX_TURNS;
        const x = (t - 0.5) * helixLength; // 横方向に伸びる

        // 第一の螺旋（Y-Z平面で回転）
        const y1 = Math.cos(angle) * helixRadius;
        const z1 = Math.sin(angle) * helixRadius;
        positions.push(new THREE.Vector3(x, y1, z1));

        // 第二の螺旋（180度位相をずらす）
        const y2 = Math.cos(angle + Math.PI) * helixRadius;
        const z2 = Math.sin(angle + Math.PI) * helixRadius;
        positions.push(new THREE.Vector3(x, y2, z2));
      }

      // JSIRテキストを背景に追加（少し後ろに配置）
      jsirPixels.forEach(pixel => {
        positions.push(new THREE.Vector3(pixel.x, pixel.y, pixel.z - 60));
      });

      // 残りの粒子をランダムに配置
      while (positions.length < PARTICLE_COUNT) {
        const angle = Math.random() * Math.PI * 2 * DNA_HELIX_TURNS;
        const x = (Math.random() - 0.5) * helixLength;
        const radius = helixRadius + (Math.random() - 0.5) * 20;
        const y = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        positions.push(new THREE.Vector3(x, y, z));
      }

      return positions;
    };

    // JSIRテキストの位置を生成（正面向き中心）
    const generateJSIRPositions = () => {
      const jsirPixels = generateTextPixels('JSIR', 1.2);
      const positions = [];

      // メインのJSIRを正面（Z=0）に大きく配置
      jsirPixels.forEach(pixel => {
        positions.push(new THREE.Vector3(pixel.x, pixel.y, 0));
      });

      // 追加で2つのJSIRを前後に配置
      jsirPixels.forEach(pixel => {
        positions.push(new THREE.Vector3(pixel.x, pixel.y, -40));
        positions.push(new THREE.Vector3(pixel.x, pixel.y, 40));
      });

      // 残りの粒子を周囲にランダム配置
      while (positions.length < PARTICLE_COUNT) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 60 + Math.random() * 40;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = (Math.random() - 0.5) * 50;
        positions.push(new THREE.Vector3(x, y, z));
      }

      return positions;
    };

    // 細胞分裂のような2つの球体パターン
    const generateCellDivisionPositions = () => {
      const jsirPixels = generateTextPixels('JSIR', 0.6);
      const positions = [];
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const angleIncrement = Math.PI * 2 * goldenRatio;

      const sphereRadius = 30;
      const separation = 40; // 2つの球体の間隔
      const particlesPerSphere = Math.floor((PARTICLE_COUNT - jsirPixels.length) / 2);

      // 左の球体
      for (let i = 0; i < particlesPerSphere; i++) {
        const t = i / particlesPerSphere;
        const inclination = Math.acos(1 - 2 * t);
        const azimuth = angleIncrement * i;

        const radius = sphereRadius + (Math.random() - 0.5) * 3;
        const x = radius * Math.sin(inclination) * Math.cos(azimuth) - separation;
        const y = radius * Math.sin(inclination) * Math.sin(azimuth);
        const z = radius * Math.cos(inclination);

        positions.push(new THREE.Vector3(x, y, z));
      }

      // 右の球体
      for (let i = 0; i < particlesPerSphere; i++) {
        const t = i / particlesPerSphere;
        const inclination = Math.acos(1 - 2 * t);
        const azimuth = angleIncrement * i;

        const radius = sphereRadius + (Math.random() - 0.5) * 3;
        const x = radius * Math.sin(inclination) * Math.cos(azimuth) + separation;
        const y = radius * Math.sin(inclination) * Math.sin(azimuth);
        const z = radius * Math.cos(inclination);

        positions.push(new THREE.Vector3(x, y, z));
      }

      // JSIRテキストを背景に配置
      jsirPixels.forEach(pixel => {
        positions.push(new THREE.Vector3(pixel.x, pixel.y, pixel.z - 60));
      });

      return positions;
    };

    // ネットワーク/ニューラル構造パターン
    const generateNetworkPositions = () => {
      const jsirPixels = generateTextPixels('JSIR', 0.6);
      const positions = [];

      // ノード数とネットワーク構造
      const nodeCount = 15;
      const nodes = [];
      const particlesPerConnection = Math.floor((PARTICLE_COUNT - jsirPixels.length - nodeCount) / (nodeCount * 2));

      // ランダムなノード位置を生成(球状に配置)
      for (let i = 0; i < nodeCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 40 + Math.random() * 20;

        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);

        nodes.push(new THREE.Vector3(x, y, z));
        positions.push(new THREE.Vector3(x, y, z));
      }

      // ノード間を接続する粒子
      for (let i = 0; i < nodeCount; i++) {
        // 各ノードから最も近い3つのノードへ接続
        const distances = nodes.map((node, idx) => ({
          idx,
          dist: nodes[i].distanceTo(node)
        })).sort((a, b) => a.dist - b.dist);

        for (let j = 1; j <= 3 && j < distances.length; j++) {
          const targetIdx = distances[j].idx;

          for (let k = 0; k < particlesPerConnection; k++) {
            const t = k / particlesPerConnection;
            const x = nodes[i].x + (nodes[targetIdx].x - nodes[i].x) * t;
            const y = nodes[i].y + (nodes[targetIdx].y - nodes[i].y) * t;
            const z = nodes[i].z + (nodes[targetIdx].z - nodes[i].z) * t;
            positions.push(new THREE.Vector3(x, y, z));
          }
        }
      }

      // 残りの粒子をランダムに配置
      while (positions.length < PARTICLE_COUNT - jsirPixels.length) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 50 + Math.random() * 30;
        const x = Math.cos(angle) * radius;
        const y = (Math.random() - 0.5) * 60;
        const z = Math.sin(angle) * radius;
        positions.push(new THREE.Vector3(x, y, z));
      }

      // JSIRテキストを背景に配置
      jsirPixels.forEach(pixel => {
        positions.push(new THREE.Vector3(pixel.x, pixel.y, pixel.z - 60));
      });

      return positions;
    };

    // 波紋/パルスパターン
    const generateWavePositions = () => {
      const jsirPixels = generateTextPixels('JSIR', 0.6);
      const positions = [];

      const rings = 8;
      const particlesPerRing = Math.floor((PARTICLE_COUNT - jsirPixels.length) / rings);

      for (let ring = 0; ring < rings; ring++) {
        const radius = 15 + ring * 10;
        const particlesInThisRing = particlesPerRing;

        for (let i = 0; i < particlesInThisRing; i++) {
          const angle = (i / particlesInThisRing) * Math.PI * 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = (Math.random() - 0.5) * 10;

          positions.push(new THREE.Vector3(x, y, z));
        }
      }

      // JSIRテキストを中心に配置
      jsirPixels.forEach(pixel => {
        positions.push(new THREE.Vector3(pixel.x, pixel.y, pixel.z));
      });

      return positions;
    };

    // シーン設定
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000510); // 深い青黒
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

    // 7つの形状を生成（子宮全体を最初に）
    const uterusPositions = generateUterusPositions();
    const spherePositions = generateSpherePositions();
    const dnaPositions = generateDNAPositions();
    const jsirPositions = generateJSIRPositions();
    const cellDivisionPositions = generateCellDivisionPositions();
    const networkPositions = generateNetworkPositions();
    const wavePositions = generateWavePositions();

    // 初期位置を子宮全体に設定
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const pos = uterusPositions[i];
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y;
      positions[i * 3 + 2] = pos.z;

      // グラデーションカラー（青から水色、時々ピンクのアクセント）
      const colorChoice = Math.random();
      if (colorChoice > 0.9) {
        // 生命のアクセント（ピンク/赤）
        colors[i * 3] = 0.9 + Math.random() * 0.1;
        colors[i * 3 + 1] = 0.3 + Math.random() * 0.2;
        colors[i * 3 + 2] = 0.5 + Math.random() * 0.3;
      } else {
        // メインカラー（青系）
        colors[i * 3] = 0.3 + Math.random() * 0.3;
        colors[i * 3 + 1] = 0.6 + Math.random() * 0.3;
        colors[i * 3 + 2] = 0.9 + Math.random() * 0.1;
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Three.js組み込みのPointsMaterialを使用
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

    // レスポンシブなパーティクル配置
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      // モバイル: 中央上部に配置
      particleSystem.position.x = 0;
      particleSystem.position.y = 20;
      particleSystem.scale.set(0.5, 0.5, 0.5);
    } else {
      // デスクトップ: 右側に配置
      particleSystem.position.x = 40;
      particleSystem.position.y = 0;
      particleSystem.scale.set(0.7, 0.7, 0.7);
    }

    scene.add(particleSystem);

    // 周囲の環境光
    const ambientLight = new THREE.AmbientLight(0x4488ff, 0.3);
    scene.add(ambientLight);

    // 粒子の位置を更新（モーフィング）
    const updateParticlePositions = (progress, morphState) => {
      const posArray = geometry.attributes.position.array;

      // morphState: 0=子宮→球体, 1=球体→DNA, 2=DNA→JSIR, 3=JSIR→細胞分裂, 4=細胞分裂→ネットワーク, 5=ネットワーク→波紋, 6=波紋→子宮
      let sourcePos, targetPos;

      if (morphState === 0) {
        // 子宮 → 球体
        sourcePos = uterusPositions;
        targetPos = spherePositions;
      } else if (morphState === 1) {
        // 球体 → DNA
        sourcePos = spherePositions;
        targetPos = dnaPositions;
      } else if (morphState === 2) {
        // DNA → JSIR
        sourcePos = dnaPositions;
        targetPos = jsirPositions;
      } else if (morphState === 3) {
        // JSIR → 細胞分裂
        sourcePos = jsirPositions;
        targetPos = cellDivisionPositions;
      } else if (morphState === 4) {
        // 細胞分裂 → ネットワーク
        sourcePos = cellDivisionPositions;
        targetPos = networkPositions;
      } else if (morphState === 5) {
        // ネットワーク → 波紋
        sourcePos = networkPositions;
        targetPos = wavePositions;
      } else {
        // 波紋 → 子宮
        sourcePos = wavePositions;
        targetPos = uterusPositions;
      }

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const src = sourcePos[i];
        const tgt = targetPos[i];

        // 配列の境界チェック
        if (!src || !tgt) continue;

        // イージング関数（スムーズな変化）
        const eased = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        posArray[i * 3] = src.x + (tgt.x - src.x) * eased;
        posArray[i * 3 + 1] = src.y + (tgt.y - src.y) * eased;
        posArray[i * 3 + 2] = src.z + (tgt.z - src.z) * eased;
      }

      geometry.attributes.position.needsUpdate = true;
    };

    // 時計
    const clock = new THREE.Clock();

    // アニメーションループ
    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // マウス追従のスムーズな回転
      currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.05;
      currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.05;

      particleSystem.rotation.x = currentRotationRef.current.x;
      particleSystem.rotation.y += 0.001; // ゆっくりとした自動回転
      particleSystem.rotation.y += currentRotationRef.current.y * 0.01;

      // 7つの形状を順番にモーフィング（各4秒、合計28秒周期）
      // 子宮 → 球体 → DNA → JSIR → 細胞分裂 → ネットワーク → 波紋 → 子宮
      const cycleTime = elapsedTime % 28; // 合計28秒周期

      let morphState, morphProgress;
      if (cycleTime < 4) {
        // 0-4秒: 子宮 → 球体
        morphState = 0;
        morphProgress = cycleTime / 4;
      } else if (cycleTime < 8) {
        // 4-8秒: 球体 → DNA
        morphState = 1;
        morphProgress = (cycleTime - 4) / 4;
      } else if (cycleTime < 12) {
        // 8-12秒: DNA → JSIR
        morphState = 2;
        morphProgress = (cycleTime - 8) / 4;
      } else if (cycleTime < 16) {
        // 12-16秒: JSIR → 細胞分裂
        morphState = 3;
        morphProgress = (cycleTime - 12) / 4;
      } else if (cycleTime < 20) {
        // 16-20秒: 細胞分裂 → ネットワーク
        morphState = 4;
        morphProgress = (cycleTime - 16) / 4;
      } else if (cycleTime < 24) {
        // 20-24秒: ネットワーク → 波紋
        morphState = 5;
        morphProgress = (cycleTime - 20) / 4;
      } else {
        // 24-28秒: 波紋 → 子宮
        morphState = 6;
        morphProgress = (cycleTime - 24) / 4;
      }

      updateParticlePositions(morphProgress, morphState);

      // カメラのFOV変化（マウスY位置に応じて）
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

      // パーティクルの位置を画面サイズに応じて調整
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        particleSystem.position.x = 0;
        particleSystem.position.y = 20;
        particleSystem.scale.set(0.5, 0.5, 0.5);
      } else {
        particleSystem.position.x = 40;
        particleSystem.position.y = 0;
        particleSystem.scale.set(0.7, 0.7, 0.7);
      }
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
    <div className={styles.topview}>
      <div className={styles.webglBackground} ref={mountRef}></div>
      <div className={styles.contentOverlay}>
        <div className={styles.leftContent}>
          <div className={styles.svgContainer}>
            <svg viewBox="0 0 700 150" className={styles.handwritingSvg}>
              <text
                x="0"
                y="80"
                className={`${styles.handwritingText} handwriting-text`}
                stroke="var(--color-white)"
                strokeWidth="1.5"
                fill="var(--color-white)"
              >
                40年の歴史をこれからも
              </text>
            </svg>
          </div>
          <div className={styles.fadeInContainer}>
            <p className={styles.fadeInText}>
              本学会は昭和56年に生殖免疫研究会として発足し、昭和61年からの日本基礎生殖免疫学会の時代を経て、平成3年からは日本生殖免疫学会として40年以上に渡り脈々と受け継がれてまいりました。
            </p>
            <p className={styles.fadeInText}>
              本学会は生殖と免疫といういずれも生物にとって根幹となる生命現象について、それらの相互的な関係をテーマとして基礎から臨床の幅広い内容について学術的な議論の場を提供しています。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}