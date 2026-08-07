import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";
import {ease, smooth} from "../lib/motion";
import {COLORS} from "../styles/theme";

const PANELS = Array.from({length: 18}, (_, index) => ({
  angle: (index / 18) * Math.PI * 2,
  z: -index * 1.05,
  accent: index % 5 === 0,
}));

export const TunnelOutro3D = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const travel = ease(frame, [0, 89], [-1, 16]);
  const spin = ease(frame, [0, 89], [0, Math.PI * 0.24]);
  const fade = smooth(frame, [72, 89], [1, 0.16]);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.black}}>
      <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 6], fov: 48}}>
        <ambientLight intensity={0.72} />
        <directionalLight position={[4, 6, 8]} intensity={1.25} color={COLORS.white} />
        <pointLight position={[0, 0, 2]} intensity={18} distance={24} color={COLORS.green} />
        <group position={[0, 0, travel]} rotation={[0, 0, spin]}>
          {PANELS.map((panel, index) => {
            const radius = 3.5 + (index % 3) * 0.28;
            const x = Math.cos(panel.angle) * radius;
            const y = Math.sin(panel.angle) * radius;
            return (
              <group key={index} position={[x, y, panel.z]} rotation={[0, 0, panel.angle + Math.PI / 2]}>
                <mesh>
                  <planeGeometry args={[1.02, 1.82]} />
                  <meshStandardMaterial
                    color={panel.accent ? COLORS.green : index % 2 === 0 ? "#373b3c" : "#17191a"}
                    emissive={panel.accent ? COLORS.green : "#000000"}
                    emissiveIntensity={panel.accent ? 0.28 : 0}
                    roughness={0.76}
                    metalness={0.18}
                    transparent
                    opacity={fade}
                  />
                </mesh>
                <mesh position={[0, 0, 0.016]}>
                  <planeGeometry args={[0.88, 1.66]} />
                  <meshBasicMaterial color="#0d0e0e" wireframe opacity={0.48} transparent />
                </mesh>
              </group>
            );
          })}
          {[0, 1, 2, 3, 4, 5].map((ring) => (
            <mesh key={`ring-${ring}`} position={[0, 0, -ring * 3.1]}>
              <torusGeometry args={[3.95, 0.014, 8, 96]} />
              <meshBasicMaterial color={ring % 2 === 0 ? COLORS.green : COLORS.cyan} transparent opacity={0.38 * fade} />
            </mesh>
          ))}
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
