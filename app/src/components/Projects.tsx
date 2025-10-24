"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Tube, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";

const projects = [
  {
    title: "Education for All",
    description:
      "Providing access to quality education for underprivileged communities.",
    image: "https://i.ibb.co.com/Z6hgtwTX/global-educations.jpg",
    position: [-2, 1, -5],
  },
  {
    title: "Legal Aid Initiative",
    description: "Helping victims of injustice by offering free legal support.",
    image: "https://i.ibb.co.com/tw2gW6HQ/legal-aid.jpg",
    position: [2, 2, -4],
  },
  {
    title: "Awareness Campaigns",
    description:
      "Running global campaigns to educate people about their rights.",
    image: "https://i.ibb.co.com/39ch37yJ/campaign.jpg",
    position: [-2, -1, -6],
  },
  {
    title: "Volunteer Network",
    description:
      "Connecting volunteers to communities in need, amplifying impact.",
    image: "https://i.ibb.co.com/Mk0r4yZC/V-network.jpg",
    position: [2, -2, -5],
  },
];

// Component for floating, gently swaying nodes
const FloatingNode = ({ project, index }: any) => {
  const ref = useRef<any>(0);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y =
        project.position[1] + Math.sin(clock.getElapsedTime() + index) * 0.3;
      ref.current.position.x =
        project.position[0] + Math.cos(clock.getElapsedTime() + index) * 0.2;
    }
  });

  return (
    <group ref={ref}>
      {/* Node Sphere */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial
          color={"#ffffff"}
          transparent
          opacity={0.15}
          roughness={0.3}
          metalness={0.6}
        />
      </mesh>

      {/* Hover Info Panel */}
      <Html center>
        <motion.div
          whileHover={{ scale: 1.2 }}
          className="w-64 p-4 bg-black/70 rounded-3xl backdrop-blur-md cursor-pointer flex flex-col items-center shadow-lg"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-32 object-cover rounded-xl mb-2"
          />
          <h3 className="text-white font-bold text-lg text-center">
            {project.title}
          </h3>
          <p className="text-gray-300 text-sm text-center">
            {project.description}
          </p>
        </motion.div>
      </Html>
    </group>
  );
};

// Connect nodes with curved tubes
const Connector = ({ start, end }: any) => {
  const curve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(...start),
    new THREE.Vector3(
      (start[0] + end[0]) / 2,
      start[1] + 1,
      (start[2] + end[2]) / 2
    ),
    new THREE.Vector3(
      (start[0] + end[0]) / 2,
      end[1] - 1,
      (start[2] + end[2]) / 2
    ),
    new THREE.Vector3(...end)
  );

  return <Tube args={[curve, 64, 0.03, 8, false]} material-color="#6366f1" />;
};

const Projects = () => {
  return (
    <section className="relative w-full h-screen bg-gray-950">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        {/* Lights */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, 5]} intensity={0.8} />

        {/* Controls */}
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.2} />

        {/* Floating Project Nodes */}
        {projects.map((p, i) => (
          <FloatingNode key={i} project={p} index={i} />
        ))}

        {/* Connectors */}
        {projects.map((p, i) => {
          if (i === projects.length - 1) return null;
          const next = projects[i + 1];
          return <Connector key={i} start={p.position} end={next.position} />;
        })}

        {/* Sparkles for luxury cinematic feel */}
        <Sparkles
          size={4}
          scale={[20, 10, 10]}
          position={[0, 0, -5]}
          count={50}
          color="#facc15"
        />
      </Canvas>

      {/* Overlay Section Title */}
      <div className="absolute top-16 w-full text-center z-10">
        <h2 className="text-5xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
          Projects Constellation
        </h2>
        <p className="text-gray-300 mt-2 text-lg">
          Explore our initiatives in a cinematic, interactive luxury space.
        </p>
      </div>
    </section>
  );
};

export default Projects;
