import React, { useRef, useEffect } from 'react';
import RINGS from 'vanta/dist/vanta.rings.min';
import * as THREE from 'three';

export default function AnimatedBackground({ darkMode }) {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

  useEffect(() => {
    if (vantaRef.current) {
      vantaEffect.current = RINGS({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: darkMode ? 0x40e0d0 : 0x0d1a12,
        backgroundColor: darkMode ? 0x0d1a12 : 0xf5f5f5,
      });
    }
    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy();
    };
  }, [darkMode]);

  return (
    <div
      ref={vantaRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
      }}
    />
  );
}
