import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sky, Stars } from '@react-three/drei';
import * as THREE from 'three';

// --- HELPER CONFIGURATION ---

function getWeatherConfig(id, isNight) {
  // Defaults (Clear Day)
  let config = {
    type: 'clear',
    ambientColor: '#fffdeb',
    ambientIntensity: 0.85,
    dirColor: '#fff5db',
    dirIntensity: 1.3,
    dirPosition: [5, 15, 5],
    fogColor: '#93c5fd',
    fogDensity: 0.005,
    skyTurbidity: 8,
    skyRayleigh: 3,
    skySunPosition: [100, 20, 100],
    showSun: true,
    showMoon: false,
    showStars: false,
    cloudsCount: 0,
    cloudColor: '#ffffff',
    cloudOpacity: 0,
    precipitation: 'none', // 'none' | 'rain' | 'storm' | 'snow' | 'mist'
  };

  if (isNight) {
    config.ambientColor = '#0a0d26';
    config.ambientIntensity = 0.35;
    config.dirColor = '#a5b4fc';
    config.dirIntensity = 0.55;
    config.dirPosition = [-5, 15, -5];
    config.fogColor = '#050714';
    config.fogDensity = 0.008;
    config.skySunPosition = [100, -100, 100]; // sun below horizon
    config.showSun = false;
    config.showMoon = true;
    config.showStars = true;
  }

  if (!id) return config;

  const idNum = Number(id);
  
  if (idNum >= 200 && idNum < 300) {
    // Thunderstorm
    config.type = 'storm';
    config.ambientColor = '#1a1c23';
    config.ambientIntensity = 0.35;
    config.dirColor = '#4c6ef5';
    config.dirIntensity = 0.4;
    config.fogColor = isNight ? '#0b0d13' : '#343a40';
    config.fogDensity = 0.025;
    config.skySunPosition = [100, -100, 100];
    config.showSun = false;
    config.showMoon = false;
    config.showStars = false;
    config.cloudsCount = 4;
    config.cloudColor = '#2d3238';
    config.cloudOpacity = 0.85;
    config.precipitation = 'storm';
  } else if (idNum >= 300 && idNum < 600) {
    // Rain / Drizzle
    config.type = 'rain';
    config.ambientColor = isNight ? '#10121a' : '#3c4250';
    config.ambientIntensity = 0.45;
    config.dirColor = '#798099';
    config.dirIntensity = 0.5;
    config.fogColor = isNight ? '#0e1017' : '#4b5563';
    config.fogDensity = 0.02;
    config.skySunPosition = [100, -100, 100];
    config.showSun = false;
    config.showMoon = false;
    config.showStars = false;
    config.cloudsCount = 3;
    config.cloudColor = isNight ? '#1e2430' : '#708090';
    config.cloudOpacity = 0.8;
    config.precipitation = 'rain';
  } else if (idNum >= 600 && idNum < 700) {
    // Snow
    config.type = 'snow';
    config.ambientColor = isNight ? '#141a29' : '#e6f4ea';
    config.ambientIntensity = 0.6;
    config.dirColor = '#ffffff';
    config.dirIntensity = 0.6;
    config.fogColor = isNight ? '#0f1420' : '#e2e8f0';
    config.fogDensity = 0.015;
    config.skySunPosition = [100, -100, 100];
    config.showSun = false;
    config.showMoon = isNight;
    config.showStars = isNight;
    config.cloudsCount = 2;
    config.cloudColor = isNight ? '#3a4454' : '#e2e8f0';
    config.cloudOpacity = 0.75;
    config.precipitation = 'snow';
  } else if (idNum >= 700 && idNum < 800) {
    // Atmosphere (Mist, Fog, Haze)
    config.type = 'mist';
    config.ambientColor = isNight ? '#182030' : '#d1d5db';
    config.ambientIntensity = 0.55;
    config.dirColor = '#9ca3af';
    config.dirIntensity = 0.35;
    config.fogColor = isNight ? '#111827' : '#e2e8f0';
    config.fogDensity = 0.045; // thick!
    config.skySunPosition = [100, -100, 100];
    config.showSun = false;
    config.showMoon = false;
    config.showStars = false;
    config.cloudsCount = 1;
    config.cloudColor = isNight ? '#374151' : '#f1f5f9';
    config.cloudOpacity = 0.5;
    config.precipitation = 'mist';
  } else if (idNum > 800) {
    // Clouds
    const isOvercast = idNum >= 803;
    
    if (isNight) {
      config.type = 'clouds';
      config.ambientColor = '#060817';
      config.ambientIntensity = 0.3;
      config.dirColor = '#818cf8';
      config.dirIntensity = 0.45;
      config.fogColor = '#04050d';
      config.fogDensity = isOvercast ? 0.015 : 0.009;
      config.skySunPosition = [100, -100, 100];
      config.showSun = false;
      config.showMoon = !isOvercast;
      config.showStars = !isOvercast;
      config.cloudsCount = isOvercast ? 4 : 2;
      config.cloudColor = '#1f2937';
      config.cloudOpacity = isOvercast ? 0.8 : 0.5;
    } else {
      config.type = 'clouds';
      config.ambientColor = isOvercast ? '#bdc3c7' : '#fffdf0';
      config.ambientIntensity = isOvercast ? 0.65 : 0.9;
      config.dirColor = isOvercast ? '#95a5a6' : '#fff9e6';
      config.dirIntensity = isOvercast ? 0.85 : 1.4;
      config.fogColor = isOvercast ? '#cbd5e1' : '#93c5fd';
      config.fogDensity = isOvercast ? 0.012 : 0.006;
      config.skyTurbidity = isOvercast ? 14 : 9;
      config.skyRayleigh = isOvercast ? 1.5 : 3.5;
      config.skySunPosition = isOvercast ? [100, 5, 100] : [100, 25, 100];
      config.showSun = !isOvercast;
      config.cloudsCount = isOvercast ? 4 : 2;
      config.cloudColor = isOvercast ? '#cbd5e1' : '#ffffff';
      config.cloudOpacity = isOvercast ? 0.85 : 0.65;
    }
  }

  return config;
}

// --- SUB-COMPONENTS ---

// 1. Sun Mesh
function Sun() {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} position={[8, 7, -12]}>
      <sphereGeometry args={[1.8, 16, 16]} dispose={null} />
      <meshBasicMaterial color="#ffeaa7" dispose={null} />
      <pointLight color="#ffeaa7" intensity={2.0} distance={50} decay={1} />
    </mesh>
  );
}

// 2. Moon Mesh
function Moon() {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <mesh ref={meshRef} position={[-8, 6, -10]}>
      <sphereGeometry args={[1.3, 16, 16]} dispose={null} />
      <meshStandardMaterial 
        color="#fefefe" 
        emissive="#a5b4fc" 
        emissiveIntensity={0.6}
        roughness={0.8}
        dispose={null}
      />
    </mesh>
  );
}

// 3. Lightning Controller (Pure Ref Manipulation for Performance)
function Lightning({ active }) {
  const lightRef = useRef();
  const flashSequence = useRef([]);
  const timeSinceLastFlash = useRef(0);
  const nextFlashTime = useRef(Math.random() * 5 + 3);

  useFrame((state, delta) => {
    if (!lightRef.current) return;

    if (!active) {
      lightRef.current.intensity = 0;
      return;
    }
    
    timeSinceLastFlash.current += delta;
    
    // If a flash sequence is active
    if (flashSequence.current.length > 0) {
      const nextStep = flashSequence.current[0];
      nextStep.duration -= delta;
      lightRef.current.intensity = nextStep.intensity;
      if (nextStep.duration <= 0) {
        flashSequence.current.shift();
        if (flashSequence.current.length === 0) {
          lightRef.current.intensity = 0;
        }
      }
    } else if (timeSinceLastFlash.current > nextFlashTime.current) {
      // Start new lightning burst
      timeSinceLastFlash.current = 0;
      nextFlashTime.current = Math.random() * 8 + 4; // every 4-12 seconds
      
      const isDouble = Math.random() > 0.4;
      if (isDouble) {
        flashSequence.current = [
          { intensity: 4.5, duration: 0.08 },
          { intensity: 0.0, duration: 0.05 },
          { intensity: 3.0, duration: 0.12 },
          { intensity: 0.0, duration: 0.1 }
        ];
      } else {
        flashSequence.current = [
          { intensity: 4.0, duration: 0.12 },
          { intensity: 0.0, duration: 0.08 }
        ];
      }
      lightRef.current.intensity = flashSequence.current[0].intensity;
    }
  });

  return (
    <directionalLight ref={lightRef} position={[10, 30, -5]} intensity={0} color="#ffffff" />
  );
}

// 4. Stylized 3D Cloud
function StyledCloud({ initialPosition, scale = 1, speed = 0.05, color = "#ffffff", opacity = 0.85 }) {
  const groupRef = useRef();
  const pos = useMemo(() => [...initialPosition], [initialPosition]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    const speedMultiplier = Math.min(delta * 60, 3);

    // Gently float vertically
    groupRef.current.position.y = pos[1] + Math.sin(state.clock.getElapsedTime() * 0.4 + pos[0]) * 0.12;
    
    // Drift horizontally
    pos[0] += speed * 0.1 * speedMultiplier;
    if (pos[0] > 18) {
      pos[0] = -18; // Wrap around
    }
    groupRef.current.position.x = pos[0];
  });

  return (
    <group ref={groupRef} position={[pos[0], pos[1], pos[2]]} scale={[scale, scale, scale]}>
      {/* Center sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.2, 10, 10]} dispose={null} />
        <meshLambertMaterial color={color} transparent opacity={opacity} dispose={null} />
      </mesh>
      {/* Left sphere */}
      <mesh position={[-1.0, -0.2, 0]} scale={[0.8, 0.8, 0.8]}>
        <sphereGeometry args={[1.2, 10, 10]} dispose={null} />
        <meshLambertMaterial color={color} transparent opacity={opacity} dispose={null} />
      </mesh>
      {/* Right sphere */}
      <mesh position={[1.0, -0.2, 0]} scale={[0.8, 0.8, 0.8]}>
        <sphereGeometry args={[1.2, 10, 10]} dispose={null} />
        <meshLambertMaterial color={color} transparent opacity={opacity} dispose={null} />
      </mesh>
      {/* Top sphere */}
      <mesh position={[0.2, 0.6, 0]} scale={[0.7, 0.7, 0.7]}>
        <sphereGeometry args={[1.2, 10, 10]} dispose={null} />
        <meshLambertMaterial color={color} transparent opacity={opacity} dispose={null} />
      </mesh>
    </group>
  );
}

// 4b. Clouds Layer
function CloudsLayer({ count, color, opacity }) {
  const clouds = useMemo(() => {
    const data = [
      { position: [-12, 4, -6], scale: 1.2, speed: 0.08 },
      { position: [2, 3, -7], scale: 0.9, speed: 0.06 },
      { position: [-5, 5, -8], scale: 1.4, speed: 0.04 },
      { position: [10, 2, -5], scale: 0.8, speed: 0.1 },
    ];
    return data.slice(0, count);
  }, [count]);

  return (
    <>
      {clouds.map((cloud, i) => (
        <StyledCloud
          key={i}
          initialPosition={cloud.position}
          scale={cloud.scale}
          speed={cloud.speed}
          color={color}
          opacity={opacity}
        />
      ))}
    </>
  );
}

// 5. Floating Particles (Dust Motes / Fireflies / Mist)
function FloatingParticles({ count = 30, color = "#ffeaa7", opacity = 0.35, speedFactor = 1, size = 0.05 }) {
  const tempObject = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 35;
      const y = (Math.random() - 0.5) * 30;
      const z = (Math.random() - 0.5) * 25;
      const speed = (0.005 + Math.random() * 0.01) * speedFactor;
      const wobbleSpeed = 0.2 + Math.random() * 0.5;
      const wobbleAmount = 0.05 + Math.random() * 0.1;
      const wobblePhase = Math.random() * Math.PI * 2;
      data.push({ x, y, z, speed, wobbleSpeed, wobbleAmount, wobblePhase });
    }
    return data;
  }, [count, speedFactor]);

  const meshRef = useRef();

  useFrame((state, delta) => {
    const speedMultiplier = Math.min(delta * 60, 3);
    const time = state.clock.getElapsedTime();

    if (!meshRef.current) return;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.y += p.speed * speedMultiplier;
      if (p.y > 15) {
        p.y = -15;
        p.x = (Math.random() - 0.5) * 35;
        p.z = (Math.random() - 0.5) * 25;
      }

      const currentX = p.x + Math.sin(time * p.wobbleSpeed + p.wobblePhase) * p.wobbleAmount;
      tempObject.position.set(currentX, p.y, p.z);
      tempObject.updateMatrix();
      meshRef.current.setMatrixAt(i, tempObject.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[size, 4, 4]} dispose={null} />
      <meshBasicMaterial color={color} transparent opacity={opacity} dispose={null} />
    </instancedMesh>
  );
}

// 6. Rain Particles (Optimized)
function RainParticles({ count = 300, color = "#a5d8ff", opacity = 0.45, speedFactor = 1, wind = -0.05 }) {
  const tempObject = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 35;
      const y = Math.random() * 35 - 15;
      const z = (Math.random() - 0.5) * 25;
      const speed = (0.25 + Math.random() * 0.15) * speedFactor;
      data.push({ x, y, z, speed });
    }
    return data;
  }, [count, speedFactor]);

  const meshRef = useRef();

  useFrame((state, delta) => {
    const speedMultiplier = Math.min(delta * 60, 3);
    if (!meshRef.current) return;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.y -= p.speed * speedMultiplier;
      p.x += wind * p.speed * speedMultiplier;

      if (p.y < -15 || p.x < -20 || p.x > 20) {
        p.y = 20;
        p.x = (Math.random() - 0.5) * 35;
        p.z = (Math.random() - 0.5) * 25;
      }
      tempObject.position.set(p.x, p.y, p.z);
      tempObject.rotation.set(0, 0, wind * 1.5);
      tempObject.updateMatrix();
      meshRef.current.setMatrixAt(i, tempObject.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <boxGeometry args={[0.015, 0.7, 0.015]} dispose={null} />
      <meshBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} dispose={null} />
    </instancedMesh>
  );
}

// 7. Snow Particles (Optimized)
function SnowParticles({ count = 150, color = "#ffffff", opacity = 0.75, speedFactor = 1 }) {
  const tempObject = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 35;
      const y = Math.random() * 35 - 15;
      const z = (Math.random() - 0.5) * 25;
      const speed = (0.03 + Math.random() * 0.04) * speedFactor;
      const wobbleSpeed = 0.6 + Math.random() * 1.2;
      const wobbleAmount = 0.15 + Math.random() * 0.2;
      const wobblePhase = Math.random() * Math.PI * 2;
      data.push({ x, y, z, speed, wobbleSpeed, wobbleAmount, wobblePhase });
    }
    return data;
  }, [count, speedFactor]);

  const meshRef = useRef();

  useFrame((state, delta) => {
    const speedMultiplier = Math.min(delta * 60, 3);
    const time = state.clock.getElapsedTime();
    if (!meshRef.current) return;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.y -= p.speed * speedMultiplier;
      if (p.y < -15) {
        p.y = 20;
        p.x = (Math.random() - 0.5) * 35;
        p.z = (Math.random() - 0.5) * 25;
      }

      const currentX = p.x + Math.sin(time * p.wobbleSpeed + p.wobblePhase) * p.wobbleAmount;
      const currentZ = p.z + Math.cos(time * p.wobbleSpeed + p.wobblePhase) * p.wobbleAmount;

      tempObject.position.set(currentX, p.y, currentZ);
      tempObject.updateMatrix();
      meshRef.current.setMatrixAt(i, tempObject.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[0.07, 4, 4]} dispose={null} />
      <meshBasicMaterial color={color} transparent opacity={opacity} dispose={null} />
    </instancedMesh>
  );
}

// --- MAIN CONTAINER ---

export default function WeatherBackground3D({ weatherCode, isNight }) {
  const config = useMemo(() => getWeatherConfig(weatherCode, isNight), [weatherCode, isNight]);

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      <Canvas
        dpr={[1, 1.5]} // Limit device pixel ratio slightly for extra performance on high-DPI screens
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <fogExp2 attach="fog" args={[config.fogColor, config.fogDensity]} />
        
        {/* Lights */}
        <ambientLight color={config.ambientColor} intensity={config.ambientIntensity} />
        <directionalLight 
          position={config.dirPosition} 
          intensity={config.dirIntensity} 
          color={config.dirColor} 
        />

        {/* Lightning Flashes (Thunderstorms) */}
        <Lightning active={config.precipitation === 'storm'} />

        {/* Sky / Stars */}
        <Sky 
          sunPosition={config.skySunPosition} 
          distance={450000} 
          mieCoefficient={0.005} 
          mieDirectionalG={0.8} 
          rayleigh={config.skyRayleigh} 
          turbidity={config.skyTurbidity} 
        />

        {config.showStars && (
          <Stars 
            radius={80} 
            depth={40} 
            count={800} // Reduced star count from 2500 to 800 for software WebGL performance
            factor={3} 
            saturation={0.5} 
            fade 
            speed={1.0} 
          />
        )}

        {/* Sun and Moon Meshes */}
        {config.showSun && <Sun />}
        {config.showMoon && <Moon />}

        {/* Clouds */}
        {config.cloudsCount > 0 && (
          <CloudsLayer 
            count={config.cloudsCount} 
            color={config.cloudColor} 
            opacity={config.cloudOpacity} 
          />
        )}

        {/* Precipitation / Atmospheric Particles */}
        {config.precipitation === 'rain' && <RainParticles wind={-0.05} />}
        {config.precipitation === 'storm' && <RainParticles count={500} wind={-0.12} speedFactor={1.3} />}
        {config.precipitation === 'snow' && <SnowParticles />}
        
        {/* Clear Day floating dust or Clear Night fireflies */}
        {config.type === 'clear' && !isNight && (
          <FloatingParticles count={25} color="#ffeaa7" opacity={0.3} size={0.04} />
        )}
        {config.type === 'clear' && isNight && (
          <FloatingParticles count={15} color="#818cf8" opacity={0.4} speedFactor={0.5} size={0.03} />
        )}

        {/* Mist/Fog drifting particles */}
        {config.precipitation === 'mist' && (
          <FloatingParticles count={35} color={isNight ? "#475569" : "#e2e8f0"} opacity={0.25} speedFactor={0.2} size={0.08} />
        )}
      </Canvas>
    </div>
  );
}
