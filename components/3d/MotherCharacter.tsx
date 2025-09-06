import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, Cylinder } from '@react-three/drei';

interface MotherCharacterProps {
  animation?: 'cooking' | 'presenting' | 'waving' | 'earning';
  position?: [number, number, number];
}

export function MotherCharacter({
  animation = 'cooking',
  position = [0, 0, 0],
}: MotherCharacterProps) {
  const meshRef = useRef<any>();
  const potRef = useRef<any>();
  const steamRef = useRef<any>();

  useFrame(state => {
    if (meshRef.current) {
      // Gentle breathing animation
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;

      if (animation === 'cooking') {
        // Cooking animation - slight stirring motion
        meshRef.current.rotation.z =
          Math.sin(state.clock.elapsedTime * 3) * 0.1;
      } else if (animation === 'presenting') {
        // Presenting dish animation
        meshRef.current.rotation.y =
          Math.sin(state.clock.elapsedTime * 2) * 0.2;
      } else if (animation === 'waving') {
        // Waving animation
        meshRef.current.rotation.z =
          Math.sin(state.clock.elapsedTime * 4) * 0.3;
      }
    }

    // Animate cooking pot
    if (potRef.current && animation === 'cooking') {
      potRef.current.rotation.y += 0.01;
    }

    // Animate steam particles
    if (steamRef.current && animation === 'cooking') {
      steamRef.current.position.y =
        2 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
      steamRef.current.material.opacity =
        0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group position={position}>
      {/* Mother figure */}
      <group ref={meshRef}>
        {/* Head */}
        <Sphere args={[0.4, 16, 16]} position={[0, 2, 0]}>
          <meshStandardMaterial color="#F4A460" />
        </Sphere>

        {/* Hair */}
        <Sphere args={[0.45, 16, 16]} position={[0, 2.2, -0.1]}>
          <meshStandardMaterial color="#8B4513" />
        </Sphere>

        {/* Body */}
        <Cylinder args={[0.6, 0.8, 1.5, 8]} position={[0, 0.5, 0]}>
          <meshStandardMaterial color="#FF6B6B" />
        </Cylinder>

        {/* Arms */}
        <Cylinder
          args={[0.15, 0.2, 1.2, 8]}
          position={[-0.8, 1, 0]}
          rotation={[0, 0, 0.3]}
        >
          <meshStandardMaterial color="#F4A460" />
        </Cylinder>
        <Cylinder
          args={[0.15, 0.2, 1.2, 8]}
          position={[0.8, 1, 0]}
          rotation={[0, 0, -0.3]}
        >
          <meshStandardMaterial color="#F4A460" />
        </Cylinder>

        {/* Apron */}
        <Box args={[1.2, 1, 0.1]} position={[0, 0.5, 0.4]}>
          <meshStandardMaterial color="#FFF8DC" />
        </Box>
      </group>

      {/* Cooking pot (only for cooking animation) */}
      {animation === 'cooking' && (
        <group>
          <Cylinder
            ref={potRef}
            args={[0.8, 0.6, 0.6, 16]}
            position={[0, -1, 1]}
          >
            <meshStandardMaterial color="#2C3E50" />
          </Cylinder>

          {/* Steam particles */}
          <group ref={steamRef}>
            <Sphere args={[0.1, 8, 8]} position={[-0.2, 2, 1]}>
              <meshStandardMaterial color="#E8E8E8" transparent opacity={0.4} />
            </Sphere>
            <Sphere args={[0.15, 8, 8]} position={[0.1, 2.3, 1]}>
              <meshStandardMaterial color="#E8E8E8" transparent opacity={0.3} />
            </Sphere>
            <Sphere args={[0.12, 8, 8]} position={[0.3, 2.6, 1]}>
              <meshStandardMaterial color="#E8E8E8" transparent opacity={0.2} />
            </Sphere>
          </group>
        </group>
      )}

      {/* Dish for presenting animation */}
      {animation === 'presenting' && (
        <Cylinder
          args={[0.5, 0.5, 0.1, 16]}
          position={[0.8, 1, 0.5]}
          rotation={[0, 0, -0.3]}
        >
          <meshStandardMaterial color="#FFA500" />
        </Cylinder>
      )}

      {/* Wallet for earning animation */}
      {animation === 'earning' && (
        <Box
          args={[0.3, 0.2, 0.05]}
          position={[0.7, 1.2, 0.3]}
          rotation={[0, 0.3, -0.2]}
        >
          <meshStandardMaterial color="#4A5568" />
        </Box>
      )}
    </group>
  );
}
