'use client';

import React, { useRef, useEffect, memo } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface CharacterViewerProps {
  animationName: string;
}

const CharacterViewer: React.FC<CharacterViewerProps> = ({ animationName }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);

  const modelUrl = 'https://models.readyplayer.me/6696773531ed42951d31d48c.glb';

  useEffect(() => {
    if (!mountRef.current) return;

    let isMounted = true;
    const currentMount = mountRef.current;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(50, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 1.5, 3);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    currentMount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableRotate = false;
    controls.target.set(0, 1, 0);
    controls.update();

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(2, 5, 3);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    let mixer: THREE.AnimationMixer | null = null;
    const actions: { [key: string]: THREE.AnimationAction } = {};
    let activeAction: THREE.AnimationAction | null = null;

    const loader = new GLTFLoader();
    loader.load(modelUrl, (gltf) => {
      if (!isMounted) return;
      const model = gltf.scene;
      model.scale.set(1.2, 1.2, 1.2);
      model.position.y = -1;
      scene.add(model);
      
      mixer = new THREE.AnimationMixer(model);
      gltf.animations.forEach(clip => {
        const action = mixer!.clipAction(clip);
        actions[clip.name.toLowerCase()] = action;
      });

      const initialAnim = actions['idle'] || actions['standing idle'] || Object.values(actions)[0];
      if (initialAnim) {
        activeAction = initialAnim;
        activeAction.play();
      }
    });

    const clock = new THREE.Clock();
    const animate = () => {
      if (!isMounted) return;
      requestAnimationFrame(animate);
      const delta = clock.getDelta();
      if (mixer) mixer.update(delta);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    const fadeToAction = (name: string, duration: number) => {
      const animMap: { [key: string]: string[] } = {
        idle: ['idle', 'standing idle'],
        paymentreceived: ['waving', 'wave', 'clapping'],
        processing: ['walking', 'walk', 'talking'],
        error: ['no', 'headshake', 'sad idle'],
        confirm: ['yes', 'thumbs up', 'hip hop dancing'],
        thinking: ['thinking', 'head nod'],
      };
      
      const targetAnimationKeys = animMap[name.toLowerCase()] || ['idle'];
      let nextAction: THREE.AnimationAction | undefined;

      for (const key of targetAnimationKeys) {
        if (actions[key]) {
            nextAction = actions[key];
            break;
        }
      }

      if (!nextAction) {
        nextAction = actions['idle'] || Object.values(actions)[0];
      }
      
      if (activeAction && nextAction && activeAction !== nextAction) {
        activeAction.fadeOut(duration);
        nextAction.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(duration).play();
        activeAction = nextAction;
      }
    };

    (currentMount as any).switchAnimation = (name: string) => fadeToAction(name, 0.5);

    if (animationName) {
        setTimeout(() => fadeToAction(animationName, 0.5), 1000); // initial anim
    }

    return () => {
      isMounted = false;
      window.removeEventListener('resize', handleResize);
      if (currentMount && renderer.domElement) {
        try {
            currentMount.removeChild(renderer.domElement);
        } catch (e) {
            // Ignore error if element is already removed
        }
      }
      renderer.dispose();
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else if(object.material) {
            object.material.dispose();
          }
        }
      });
    };
  }, [modelUrl]);
  
  useEffect(() => {
    if (mountRef.current && (mountRef.current as any).switchAnimation) {
      (mountRef.current as any).switchAnimation(animationName);
    }
  }, [animationName]);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default memo(CharacterViewer);
