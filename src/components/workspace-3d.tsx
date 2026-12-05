'use client';

import {useEffect, useRef} from 'react';
import * as THREE from 'three';

export default function Workspace3D({onUnavailable}: {onUnavailable: () => void}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, powerPreference:'low-power'});
    } catch {
      onUnavailable();
      return;
    }

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 45);
    const model = new THREE.Group();
    scene.add(model, new THREE.HemisphereLight(0xc6cfff, 0x242038, 2.25));

    function light(color: number, intensity: number, position: [number, number, number]) {
      const lamp = new THREE.DirectionalLight(color, intensity);
      lamp.position.set(...position);
      scene.add(lamp);
    }
    light(0xc8d9ff, 3, [1, 5, 5]);
    light(0x8c56f5, 4.5, [-4, 3, -2]);

    const graphite = new THREE.MeshStandardMaterial({color:0x33364d, metalness:.45, roughness:.44});
    const dark = new THREE.MeshStandardMaterial({color:0x131624, roughness:.55});
    const keys = new THREE.MeshStandardMaterial({color:0x505775, roughness:.45});
    const led = new THREE.MeshBasicMaterial({color:0x8874ff});
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 640;
    screenCanvas.height = 400;
    const ctx = screenCanvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(screenCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.MeshBasicMaterial({map:texture});
    const boxGeometry = new THREE.BoxGeometry();
    function box(size: [number, number, number], position: [number, number, number], material: THREE.Material) {
      const mesh = new THREE.Mesh(boxGeometry, material);
      mesh.scale.set(...size);
      mesh.position.set(...position);
      model.add(mesh);
      return mesh;
    }

    box([5.7,.27,3.3], [0,-.13,0], graphite);
    box([5.3,.08,3], [0,-.29,0], dark);
    box([1.35,.045,.028], [-1.5,-.13,1.66], led);
    box([.7,.045,.028], [1.8,-.13,1.66], led);
    box([3.55,2.28,1.04], [-.62,1.86,-.51], graphite);
    box([3.31,2.04,.075], [-.62,1.86,.035], dark);
    box([3.12,1.85,.03], [-.62,1.86,.085], screen);
    box([.52,.77,.57], [-.62,.43,-.5], dark);
    box([1.62,.12,1.04], [-.62,.06,-.46], graphite);
    box([3.16,.13,.86], [-.53,.13,1.01], graphite);
    for (let row=0; row<4; row++) {
      for (let col=0; col<15; col++) box([.157,.06,.14], [-1.81+col*.183,.225,.72+row*.17], keys);
    }
    box([1.15,1.84,1.16], [1.87,.93,-.5], graphite);
    for (let i=0; i<6; i++) {
      box([.96,.17,.03], [1.87,.34+i*.237,.09], dark);
      box([.62,.019,.03], [1.78,.36+i*.237,.114], led);
    }
    const grid = new THREE.GridHelper(24, 44, 0x38375b, 0x181a2a);
    grid.position.y = -.34;
    scene.add(grid);

    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    element.append(renderer.domElement);
    const resize = new ResizeObserver(() => {
      const {clientWidth: width, clientHeight: height} = element;
      if (!height || !width) return;
      camera.aspect = width/height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resize.observe(element);

    const pointer = new THREE.Vector2();
    const target = new THREE.Vector3();
    camera.position.set(4,3.2,9.8);
    const pointerMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      pointer.set((event.clientX-bounds.left)/bounds.width-.5,(event.clientY-bounds.top)/bounds.height-.5);
    };
    const resetPointer = () => pointer.set(0,0);
    element.addEventListener('pointermove', pointerMove);
    element.addEventListener('pointerleave', resetPointer);
    renderer.domElement.addEventListener('webglcontextlost', onUnavailable);

    let visible = true;
    const visibility = new IntersectionObserver(([entry]) => {visible = entry.isIntersecting;});
    visibility.observe(element);
    let lastFrame = -1;
    renderer.setAnimationLoop((time) => {
      if (!visible || document.hidden) return;
      const frame = motion.matches ? 0 : Math.floor(time/650)%2;
      if (frame !== lastFrame) {
        ctx.fillStyle = '#0c1020';
        ctx.fillRect(0,0,640,400);
        ctx.font = '22px monospace';
        const commands = [
          ['#9784ff','harsh@workspace ~ % npm run dev'],
          ['#9eacd2','Starting development server…'],
          ['#83e8bf','✓ API server ready'],
          ['#83e8bf','✓ PostgreSQL connected'],
          ['#83e8bf','✓ Redis connected'],
          ['#b8c6ff','GET /api/health   200 OK'],
          ['#9784ff',frame ? '❯ ▋' : '❯'],
        ];
        commands.forEach(([color, value], i) => {
          ctx.fillStyle = color;
          ctx.fillText(value, 36, 66+i*45);
        });
        texture.needsUpdate = true;
        lastFrame = frame;
      }
      const scroll = motion.matches ? 0 : Math.min(window.scrollY/650,1);
      const x = motion.matches ? 0 : pointer.x;
      const y = motion.matches ? 0 : pointer.y;
      const distance = camera.aspect < 1 ? 4/camera.aspect : 0;
      camera.position.lerp(target.set(4+x*2,3.2-y+scroll,9.8+distance+scroll),.08);
      camera.lookAt(0,1.08,0);
      renderer.render(scene,camera);
    });

    return () => {
      resize.disconnect();
      visibility.disconnect();
      element.removeEventListener('pointermove', pointerMove);
      element.removeEventListener('pointerleave', resetPointer);
      renderer.domElement.removeEventListener('webglcontextlost', onUnavailable);
      renderer.setAnimationLoop(null);
      renderer.domElement.remove();
      renderer.dispose();
      boxGeometry.dispose();
      grid.dispose();
      [graphite,dark,keys,led,screen].forEach(material => material.dispose());
      texture.dispose();
    };
  }, [onUnavailable]);
  return <div className="workspace-canvas" ref={host} aria-hidden="true" />;
}
