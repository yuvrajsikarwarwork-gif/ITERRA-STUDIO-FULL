import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

const GlitchedMRI = () => {
  const meshRef = useRef();
  
  // Define the dynamic color palette based on front-end aesthetics
  const palette = useMemo(() => [
    new THREE.Color('#38BDF8'), // Sky Blue
    new THREE.Color('#A855F7'), // Purple
    new THREE.Color('#34D399'), // Emerald Green
    new THREE.Color('#FB7185'), // Rose
    new THREE.Color('#818CF8'), // Indigo
  ], []);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        colorAqua: { value: new THREE.Color('#38BDF8') },   
        colorPeri: { value: new THREE.Color('#818CF8') }, 
        colorNavy: { value: new THREE.Color('#0B1120') }, 
      },
      vertexShader: `
        uniform float time;
        varying vec3 vPosition;
        varying vec3 vNormal;
        void main() {
          vPosition = position;
          vNormal = normal;
          vec3 pos = position;
          float noise = sin(pos.x * 2.0 + time * 1.5) * cos(pos.y * 2.0 + time * 1.2);
          pos += normal * noise * 0.05; 
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 colorAqua;
        uniform vec3 colorPeri;
        uniform vec3 colorNavy;
        varying vec3 vPosition;
        varying vec3 vNormal;
        float random(vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123); }
        void main() {
          float grain = random(vPosition.xy * 120.0 + time) * 0.06;
          float blotch = sin(vPosition.x * 1.5 + time) * cos(vPosition.y * 1.5 - time);
          vec3 baseColor = mix(colorNavy, colorPeri, smoothstep(-0.4, 0.6, blotch));
          
          float scanLine = step(0.98, sin(vPosition.y * 20.0 + time * 2.0)) * 0.15; 
          float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.2);
          vec3 finalColor = baseColor + scanLine + (fresnel * colorAqua * 0.6) + grain;
          
          gl_FragColor = vec4(finalColor, 0.95);
        }
      `,
      transparent: true,
    });
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // 1. Handle the "Wide then Thin" rotation sequence
    const rotSpeed = 0.42; 
    const currentRot = time * rotSpeed;

    if (meshRef.current) {
      meshRef.current.rotation.y = currentRot;
      meshRef.current.position.y = Math.sin(time * 1.2) * 0.1;
      meshRef.current.rotation.z = Math.sin(time * 0.25) * 0.05;
    }
    
    // 2. Dynamic Color Shifting
    if(shaderMaterial.uniforms) {
      shaderMaterial.uniforms.time.value = time;

      const colorProgress = Math.abs(((currentRot * 0.15) / (Math.PI * 2)) % 1.0); 
      const rawIndex = colorProgress * palette.length;
      
      const i1 = Math.floor(rawIndex) % palette.length;
      const i2 = (i1 + 1) % palette.length;
      const blend = rawIndex - Math.floor(rawIndex); 
      
      shaderMaterial.uniforms.colorAqua.value.lerpColors(palette[i1], palette[i2], blend);
      
      const i3 = (i1 + 1) % palette.length;
      const i4 = (i1 + 2) % palette.length;
      shaderMaterial.uniforms.colorPeri.value.lerpColors(palette[i3], palette[i4], blend);
    }
  });

  // Calculate a uniform scale multiplier based on screen width to maintain exact proportions
  const globalScale = window.innerWidth < 768 ? 0.75 : 1;

  return (
    <group ref={meshRef}>
      {/* Base Proportions: [2.1, 4.4, 1.4]. Multiplied uniformly by globalScale to keep shape identical. */}
      <mesh material={shaderMaterial} scale={[2.1 * globalScale, 4.4 * globalScale, 1.4 * globalScale]}>
        <sphereGeometry args={[1, 64, 64]} />
      </mesh>
    </group>
  );
};

const Centerpiece = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.05 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="centerpiece" className="relative w-full min-h-[60vh] md:h-[85vh] flex flex-col md:flex-row items-center justify-start md:justify-center overflow-hidden py-16 md:py-20 z-10 backdrop-blur-2xl bg-[#0B1120]">
      <div className="relative md:absolute md:inset-0 z-20 flex flex-col items-center justify-center px-6 w-full pointer-events-none mb-8 md:mb-0">
        <div className="text-center max-w-4xl flex flex-col items-center">
          <h2 className="text-[10px] md:text-sm font-bold uppercase tracking-[0.3em] text-[#38BDF8] mb-4">The Centerpiece</h2>
          <p className="text-xl md:text-5xl font-black leading-[1.1] text-white tracking-tighter mb-4 md:mb-6">Clarity isn't clean. It's revealed through iteration.</p>
          <p className="text-slate-400 text-xs md:text-lg opacity-80 italic">A product isn’t finished when it launches. It’s finished when it becomes clear, stable, and scalable.</p>
        </div>
      </div>
      <div className="w-full h-[40vh] md:h-full relative z-10">
        <AnimatePresence>
          {isVisible && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5, ease: "easeInOut" }} className="w-full h-full absolute inset-0">
              <Canvas camera={{ position: [0, 0, 8], fov: 45 }} className="w-full h-full opacity-80 pointer-events-none">
                <ambientLight intensity={0.5} /> 
                <spotLight position={[0, 10, 0]} angle={0.5} penumbra={1} intensity={1.0} color="#ffffff" />
                <pointLight position={[-4, 2, -2]} intensity={2.0} color="#818CF8" /> 
                <pointLight position={[4, -2, 2]} intensity={1.2} color="#38BDF8" /> 
                <Environment preset="city" />
                <GlitchedMRI />
              </Canvas>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
export default Centerpiece;