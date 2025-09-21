'use client';
import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const FloatingLogos = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;
        const currentMount = mountRef.current;
        let isMounted = true;

        // Scene
        const scene = new THREE.Scene();

        // Camera
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 5;

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        currentMount.appendChild(renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
        scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xffffff, 3, 20);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);
        
        const pointLight2 = new THREE.PointLight(0xff00ff, 2, 20);
        pointLight2.position.set(-5, -5, 5);
        scene.add(pointLight2);

        // Geometries
        const geometries = [
            new THREE.BoxGeometry(1, 1, 1),
            new THREE.SphereGeometry(0.7, 32, 32),
            new THREE.TorusGeometry(0.5, 0.2, 16, 100),
            new THREE.IcosahedronGeometry(0.8),
            new THREE.ConeGeometry(0.6, 1, 32),
        ];

        // Materials
        const material = new THREE.MeshStandardMaterial({
            color: 0x222222,
            metalness: 0.8,
            roughness: 0.1,
            transparent: true,
            opacity: 0.5,
        });

        // Create and position meshes
        const meshes: THREE.Mesh[] = [];
        for (let i = 0; i < 20; i++) {
            const geometry = geometries[Math.floor(Math.random() * geometries.length)];
            const mesh = new THREE.Mesh(geometry, material);

            mesh.position.x = (Math.random() - 0.5) * 15;
            mesh.position.y = (Math.random() - 0.5) * 15;
            mesh.position.z = (Math.random() - 0.5) * 10;
            mesh.rotation.x = Math.random() * 2 * Math.PI;
            mesh.rotation.y = Math.random() * 2 * Math.PI;
            
            const scale = Math.random() * 0.3 + 0.2;
            mesh.scale.set(scale, scale, scale);
            
            meshes.push(mesh);
            scene.add(mesh);
        }

        // Animation
        const clock = new THREE.Clock();

        const animate = () => {
            if (!isMounted) return;
            const elapsedTime = clock.getElapsedTime();

            meshes.forEach((mesh, i) => {
                const speed = 0.1 + i * 0.005;
                mesh.rotation.x += 0.002 * speed;
                mesh.rotation.y += 0.003 * speed;
                mesh.position.y += Math.sin(elapsedTime * speed + i) * 0.01;
            });
            
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };
        animate();

        // Handle window resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            isMounted = false;
            window.removeEventListener('resize', handleResize);
            currentMount.removeChild(renderer.domElement);
            material.dispose();
            geometries.forEach(g => g.dispose());
        };
    }, []);

    return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default FloatingLogos;
