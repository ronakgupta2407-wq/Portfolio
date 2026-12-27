import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getPaletteConfig } from '../data/palettes.js';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Custom GLSL Domain-Warped Liquid Obsidian & Chrome Shader
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform vec3 uAccent;
  uniform vec3 uChrome;
  uniform vec3 uBg;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (uv - 0.5) * aspect * 1.45;

    // Gentle pointer pull + scroll warp
    vec2 pointer = (uPointer - 0.5) * aspect;
    float dist = length(p - pointer);
    float ripple = exp(-dist * 2.3) * 0.22;
    p += (p - pointer) * ripple * 0.32;
    p.y += uScroll * 0.55;

    float t = uTime * 0.14;

    // Domain warping for silky liquid metal folds
    vec2 q = vec2(
      fbm(p + vec2(0.0, t * 0.8)),
      fbm(p + vec2(5.2, 1.3 - t * 0.6))
    );
    vec2 r = vec2(
      fbm(p + 2.1 * q + vec2(1.7, 9.2) + t * 0.45),
      fbm(p + 2.1 * q + vec2(8.3, 2.8) - t * 0.38)
    );

    float f = fbm(p + 1.8 * r);
    float ridges = abs(f);
    float sheen = smoothstep(0.05, 0.65, 1.0 - ridges);
    float razor = pow(smoothstep(0.72, 1.0, sheen), 4.0);

    // Architectural dark chrome gradient + focused accent caustics
    vec3 col = uBg;
    col += uChrome * sheen * 0.055;
    col += uAccent * razor * 0.16;

    // Fine pointer spotlight reflection
    float spot = exp(-dist * 2.6);
    col += uAccent * spot * 0.08;
    col += uChrome * spot * 0.03;

    // Subtle edge vignette keeping text razor-crisp
    float vig = 1.0 - smoothstep(0.45, 1.45, length((uv - 0.5) * vec2(1.25, 1.1)));
    col *= mix(0.65, 1.08, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function WebGLScene({ palette = 'crimson', reduceMotion }) {
  const mountRef = useRef(null);
  const uniformsRef = useRef(null);
  const paletteRef = useRef(getPaletteConfig(palette));

  useEffect(() => {
    const cfg = getPaletteConfig(palette);
    paletteRef.current = cfg;
    if (uniformsRef.current) {
      uniformsRef.current.targetAccent.set(...cfg.accentVec);
      uniformsRef.current.targetChrome.set(...cfg.chromeVec);
      uniformsRef.current.targetBg.set(...cfg.bgVec);
    }
  }, [palette]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      // Graceful CSS fallback if WebGL is unavailable.
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.className = 'webgl-canvas';
    container.appendChild(renderer.domElement);

    // 1. Background Shader Scene (full viewport liquid chrome)
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const cfg = paletteRef.current;
    const targetAccent = new THREE.Vector3(...cfg.accentVec);
    const targetChrome = new THREE.Vector3(...cfg.chromeVec);
    const targetBg = new THREE.Vector3(...cfg.bgVec);

    const shaderUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth * dpr, window.innerHeight * dpr) },
      uPointer: { value: new THREE.Vector2(0.65, 0.55) },
      uAccent: { value: targetAccent.clone() },
      uChrome: { value: targetChrome.clone() },
      uBg: { value: targetBg.clone() },
    };
    uniformsRef.current = { targetAccent, targetChrome, targetBg };

    const bgQuad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: shaderUniforms,
        depthTest: false,
        depthWrite: false,
      }),
    );
    bgScene.add(bgQuad);

    // 2. Foreground 3D Architectural Wireframe Scene (scroll-reactive torus knot + icosahedron)
    const fgScene = new THREE.Scene();
    const fgCamera = new THREE.PerspectiveCamera(42, window.innerWidth / Math.max(window.innerHeight, 1), 0.1, 100);
    fgCamera.position.set(0, 0, 7.2);

    const sculpturalGroup = new THREE.Group();
    const knotGeo = new THREE.TorusKnotGeometry(1.42, 0.34, 180, 24, 2, 3);
    const knotWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(knotGeo),
      new THREE.LineBasicMaterial({
        color: new THREE.Color(...cfg.chromeVec),
        transparent: true,
        opacity: 0.11,
      }),
    );

    const accentRingGeo = new THREE.TorusGeometry(2.35, 0.008, 12, 120);
    const accentRing = new THREE.Mesh(
      accentRingGeo,
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(...cfg.accentVec),
        transparent: true,
        opacity: 0.42,
      }),
    );
    accentRing.rotation.x = Math.PI * 0.36;

    const innerGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const innerWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(innerGeo),
      new THREE.LineBasicMaterial({
        color: new THREE.Color(...cfg.accentVec),
        transparent: true,
        opacity: 0.22,
      }),
    );

    sculpturalGroup.add(knotWire, accentRing, innerWire);
    sculpturalGroup.position.set(window.innerWidth > 960 ? 2.15 : 0.2, 0.1, 0);
    fgScene.add(sculpturalGroup);

    // Sparse floating orbital dust points in 3D space
    const starCount = window.innerWidth < 700 ? 60 : 120;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      starPositions[i * 3] = (Math.random() - 0.5) * 14;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starsGeo,
      new THREE.PointsMaterial({
        color: new THREE.Color(...cfg.chromeVec),
        size: 0.028,
        transparent: true,
        opacity: 0.38,
      }),
    );
    fgScene.add(stars);

    renderer.autoClear = false;

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let scrollTarget = window.scrollY;
    let scrollSmooth = window.scrollY;
    const pointerTarget = new THREE.Vector2(0.66, 0.54);

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      shaderUniforms.uResolution.value.set(w * nextDpr, h * nextDpr);
      fgCamera.aspect = w / h;
      fgCamera.updateProjectionMatrix();
      sculpturalGroup.position.x = w > 960 ? 2.15 : 0.15;
      sculpturalGroup.scale.setScalar(w < 680 ? 0.68 : 1);
    };

    const onScroll = () => {
      scrollTarget = window.scrollY;
    };

    const onPointerMove = (e) => {
      pointerTarget.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1 - e.clientY / Math.max(window.innerHeight, 1),
      );
    };

    onResize();

    const tempAccent = new THREE.Color();
    const tempChrome = new THREE.Color();

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!reduceMotion) {
        elapsed += dt;
        scrollSmooth += (scrollTarget - scrollSmooth) * 0.065;
        shaderUniforms.uPointer.value.lerp(pointerTarget, 0.05);
      }

      // Smoothly transition palette colors in WebGL
      shaderUniforms.uAccent.value.lerp(targetAccent, 0.06);
      shaderUniforms.uChrome.value.lerp(targetChrome, 0.06);
      shaderUniforms.uBg.value.lerp(targetBg, 0.06);

      tempAccent.setRGB(
        shaderUniforms.uAccent.value.x,
        shaderUniforms.uAccent.value.y,
        shaderUniforms.uAccent.value.z,
      );
      tempChrome.setRGB(
        shaderUniforms.uChrome.value.x,
        shaderUniforms.uChrome.value.y,
        shaderUniforms.uChrome.value.z,
      );
      accentRing.material.color.copy(tempAccent);
      innerWire.material.color.copy(tempAccent);
      knotWire.material.color.copy(tempChrome);
      stars.material.color.copy(tempChrome);

      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const scrollNorm = scrollSmooth / maxScroll;

      shaderUniforms.uTime.value = elapsed;
      shaderUniforms.uScroll.value = scrollNorm * 2.2;

      // Continuous sculptural drift + scroll morph across full site
      sculpturalGroup.rotation.y = elapsed * 0.14 + scrollNorm * Math.PI * 2.4 + (shaderUniforms.uPointer.value.x - 0.5) * 0.55;
      sculpturalGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.22 + scrollNorm * 1.4 - (shaderUniforms.uPointer.value.y - 0.5) * 0.4;
      sculpturalGroup.position.y = Math.sin(elapsed * 0.4) * 0.12 - scrollNorm * 0.4;
      if (window.innerWidth > 960) {
        sculpturalGroup.position.x = 2.15 - Math.sin(scrollNorm * Math.PI) * 1.85;
      }
      const targetScale = window.innerWidth < 680 ? 0.68 : 1 - scrollNorm * 0.14;
      sculpturalGroup.scale.setScalar(targetScale);

      knotWire.material.opacity = 0.12 - scrollNorm * 0.04;
      accentRing.rotation.z = elapsed * 0.25 + scrollNorm * 3.0;
      innerWire.rotation.y = -elapsed * 0.35;
      stars.rotation.y = elapsed * 0.025 + scrollNorm * 0.4;

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(fgScene, fgCamera);

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render(performance.now());

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);

      knotGeo.dispose();
      accentRingGeo.dispose();
      innerGeo.dispose();
      starsGeo.dispose();
      bgQuad.geometry.dispose();
      bgQuad.material.dispose();
      knotWire.material.dispose();
      accentRing.material.dispose();
      innerWire.material.dispose();
      stars.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reduceMotion]);

  return (
    <div className="webgl-layer" aria-hidden="true">
      <div ref={mountRef} className="webgl-mount" />
      <div className="ambient-grain" />
      <div className="ambient-grid" />
    </div>
  );
}
