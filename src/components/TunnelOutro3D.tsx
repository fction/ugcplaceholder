import {useLoader} from "@react-three/fiber";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {SRGBColorSpace, TextureLoader} from "three";
import {ease, smooth} from "../lib/motion";
import {COLORS} from "../styles/theme";

const posterPaths = [
  "ugc/posters/cryg11.jpg",
  "ugc/posters/montrun1.jpg",
  "ugc/posters/hermshop4.jpg",
  "ugc/posters/pasfut2.jpg",
  "ugc/posters/guid3.jpg",
  "ugc/posters/matuch3.jpg",
  "ugc/posters/qwe44.jpg",
];

const TunnelWorld = ({frame}: {readonly frame: number}) => {
  const textures = useLoader(TextureLoader, posterPaths.map((path) => staticFile(path)));
  textures.forEach((texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.repeat.set(1, 0.56);
    texture.offset.set(0, 0.22);
  });
  const travel = ease(frame, [0, 89], [-1, 26]);
  const roll = ease(frame, [0, 89], [-0.05, 0.24]);
  const worldFade = smooth(frame, [70, 88], [1, 0.15]);

  return (
    <group position={[0, 0, travel]} rotation={[0, 0, roll]}>
      {Array.from({length: 20}, (_, index) => {
        const side = index % 2 === 0 ? -1 : 1;
        const lane = Math.floor(index / 2);
        const x = side * (2.55 + (lane % 3) * 0.24);
        const y = ((index * 1.73) % 3.6) - 1.8;
        const z = -index * 1.42;
        const texture = textures[index % textures.length];
        return (
          <group key={index} position={[x, y, z]} rotation={[0, side * -0.34, side * -0.035]}>
            <mesh>
              <planeGeometry args={[1.35, 2.4]} />
              <meshStandardMaterial map={texture} roughness={0.76} metalness={0.08} transparent opacity={worldFade * (0.72 + (index % 3) * 0.12)} />
            </mesh>
            <mesh position={[0, 0, -0.025]}>
              <planeGeometry args={[1.44, 2.49]} />
              <meshBasicMaterial color={index % 4 === 0 ? COLORS.green : "#313535"} transparent opacity={0.35 * worldFade} />
            </mesh>
            <mesh position={[0, 0.99, 0.018]}>
              <planeGeometry args={[1.36, 0.46]} />
              <meshBasicMaterial color="#070707" />
            </mesh>
            <mesh position={[0, -0.88, 0.018]}>
              <planeGeometry args={[1.36, 0.66]} />
              <meshBasicMaterial color="#070707" />
            </mesh>
          </group>
        );
      })}
      {Array.from({length: 9}, (_, index) => (
        <mesh key={index} position={[0, 0, -index * 3.1]} rotation={[0, 0, index * 0.08]}>
          <torusGeometry args={[3.35, index % 3 === 0 ? 0.025 : 0.011, 8, 96]} />
          <meshBasicMaterial color={index % 2 === 0 ? COLORS.green : COLORS.cyan} transparent opacity={(index % 3 === 0 ? 0.46 : 0.22) * worldFade} />
        </mesh>
      ))}
    </group>
  );
};

export const TunnelOutro3D = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.black}}>
      <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 6], fov: 48}}>
        <ambientLight intensity={0.82} />
        <directionalLight position={[4, 6, 9]} intensity={1.4} color={COLORS.white} />
        <pointLight position={[0, 0, 2]} intensity={24} distance={22} color={COLORS.green} />
        <pointLight position={[-3, 1, -4]} intensity={12} distance={18} color={COLORS.cyan} />
        <TunnelWorld frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
