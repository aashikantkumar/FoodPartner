import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, Cylinder } from '@react-three/drei';

export function FloatingFoodItems() {
  const plateRef = useRef<any>();
  const bowlRef = useRef<any>();
  const breadRef = useRef<any>();

  useFrame(state => {
    if (plateRef.current) {
      plateRef.current.rotation.y += 0.01;
      plateRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
    if (bowlRef.current) {
      bowlRef.current.rotation.y -= 0.008;
      bowlRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 2.5 + 1) * 0.4;
    }
    if (breadRef.current) {
      breadRef.current.rotation.y += 0.012;
      breadRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.8 + 2) * 0.2;
    }
  });

  return (
    <>
      {/* Floating Plate */}
      <Cylinder ref={plateRef} args={[1, 1, 0.2, 16]} position={[-4, 2, -2]}>
        <meshStandardMaterial color="#F0F8FF" />
      </Cylinder>

      {/* Floating Bowl */}
      <Sphere ref={bowlRef} args={[0.8, 16, 8]} position={[4, 1, -3]}>
        <meshStandardMaterial color="#FF7F50" />
      </Sphere>

      {/* Floating Bread */}
      <Box ref={breadRef} args={[0.8, 0.5, 1.2]} position={[0, 3, -4]}>
        <meshStandardMaterial color="#DEB887" />
      </Box>
    </>
  );
}
