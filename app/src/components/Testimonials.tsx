"use client";

import React, { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Float, OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import { motion } from "framer-motion";
import { Users } from "lucide-react";
import * as THREE from "three";


// =====================
// Testimonials Data
// =====================
const testimonials = [
  {
    name: "Sara Ahmed",
    role: "Education Advocate",
    quote:
      "Joining this initiative changed my perspective. Together, we empower communities and bring real change to people’s lives.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Shormila",
    role: "Volunteer",
    quote:
      "I never realized the impact small efforts can make. This team made me part of something bigger than myself.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Lina Gomez",
    role: "Legal Support Coordinator",
    quote:
      "Seeing justice being served and lives transformed is truly inspiring. Being a part of this movement is life-changing.",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
  },
];

// =====================
// Floating Ribbon (3D Layer)
// =====================
function Ribbon() {
  const ref = useRef<THREE.Mesh | null>(null);

  useFrame(() => {
    if (ref.current) ref.current.rotation.y += 0.003;
  });


  return (
    <Float rotationIntensity={0.3} floatIntensity={0.8} speed={2}>
      <mesh ref={ref} position={[0, 0.1, 0]}>
        <torusKnotGeometry args={[1.2, 0.3, 200, 32]} />
        <meshStandardMaterial
          color="#d946ef"
          metalness={1}
          roughness={0}
          emissive="#bf00bf"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

// =====================
// Testimonials Component
// =====================
export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.fromTo(
      ".testimonial-card",
      { opacity: 0, y: 50, rotateX: -10 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        stagger: 0.25,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-black text-white overflow-hidden"
    >
      {/* 3D Canvas Animated Background */}
      <Canvas
        className="absolute inset-0 -z-10"
        camera={{ position: [0, 1, 6], fov: 45 }}
      >
        <directionalLight intensity={1} position={[5, 5, 5]} />
        <ambientLight intensity={0.5} />
        <Suspense fallback={null}>
          <Ribbon />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enableRotate={false}
          enablePan={false}
        />
      </Canvas>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 text-center mb-28"
      >
        <div className="inline-flex items-center gap-3 bg-white/5 px-5 py-2.5 rounded-full shadow-lg backdrop-blur-md">
          <Users className="w-5 h-5 text-fuchsia-300" />
          <span className="uppercase tracking-wide text-xs text-gray-300">
            Voices of Impact
          </span>
        </div>
        <h2 className="mt-8 font-extrabold text-5xl md:text-[4.2rem] leading-tight bg-clip-text text-transparent bg-linear-to-r from-fuchsia-400 via-pink-400 to-yellow-200">
          Real Humans. Real Stories.
        </h2>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 px-6">
        {testimonials.map((t, i) => (
          <motion.article
            key={i}
            className="testimonial-card group relative perspective-1000 p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-fuchsia-400/40 transition-all duration-300 hover:shadow-fuchsia-400/20 shadow-lg"
          >
            {/* Avatar */}
            <img
              src={t.avatar}
              alt="Client Avatar"
              className="w-20 h-20 rounded-full object-cover border-2 border-fuchsia-500/40 shadow-md mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
            />

            {/* Quote */}
            <blockquote className="text-gray-200 text-lg italic leading-relaxed">
              “{t.quote}”
            </blockquote>

            {/* Name & Role */}
            <div className="mt-6 text-center">
              <h3 className="text-xl font-bold group-hover:text-fuchsia-300 transition-colors">
                {t.name}
              </h3>
              <p className="text-sm text-gray-400">{t.role}</p>
            </div>

            {/* Accent Glow */}
            <div className="absolute inset-0 -z-10 bg-linear-to-br from-fuchsia-500/10 to-yellow-400/10 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500" />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
