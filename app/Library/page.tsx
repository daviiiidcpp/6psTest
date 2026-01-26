"use client";
import React from "react";
import Footer from "@/components/Library/Footer";
import Section from "@/components/Library/Section";
import { Model } from "@/components/Library/ModelCard";

export default function LibraryPage() {
  const userAvatar =
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80";
  const anaAvatar =
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80";
  const markoAvatar =
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80";
  const evaAvatar =
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80";
  const lukaAvatar =
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80";

  // Moja knjižnica - user's own models
  const myLibraryModels: Model[] = [
    {
      id: 1,
      name: "Mechanical Gear Assembly",
      type: "CAD Model",
      creator: { name: "David", avatar: userAvatar },
      sharedWith: [
        { name: "Ana Novak", avatar: anaAvatar },
        { name: "Marko Kovač", avatar: markoAvatar },
      ],
      image: [
        "https://images.unsplash.com/photo-1635350736475-c8ef4a55ebf0?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80",
      ],
      date: "21.6.2026",
      likes: 150,
      isShared: false,
    },
    {
      id: 2,
      name: "Modern House Design",
      type: "Architecture",
      creator: { name: "Jaz", avatar: userAvatar },
      sharedWith: [{ name: "Eva Horvat", avatar: evaAvatar }],
      image: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=800&q=80",
      ],
      date: "21.6.2026",
      likes: 300,
      isShared: true,
    },
    {
      id: 3,
      name: "Industrial Valve",
      type: "CAD Model",
      creator: { name: "Jaz", avatar: userAvatar },
      image: [
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=800&q=80",
      ],
      date: "9.6.2026",
      likes: 200,
      isShared: false,
    },
    {
      id: 4,
      name: "Product Bottle Design",
      type: "Product Design",
      creator: { name: "Jaz", avatar: userAvatar },
      sharedWith: [{ name: "Ana Novak", avatar: anaAvatar }],
      image: [
        "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
      ],
      date: "21.6.2026",
      likes: 200,
      isShared: true,
    },
    {
      id: 5,
      name: "Office Interior",
      type: "Interior Design",
      creator: { name: "Jaz", avatar: userAvatar },
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      date: "21.6.2026",
      likes: 200,
      isShared: false,
    },
    {
      id: 6,
      name: "Engine Component",
      type: "CAD Model",
      creator: { name: "Jaz", avatar: userAvatar },
      image:
        "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
      date: "21.6.2026",
      likes: 200,
      isShared: false,
    },
    {
      id: 7,
      name: "Abstract Sculpture",
      type: "Art Model",
      creator: { name: "Jaz", avatar: userAvatar },
      image: [
        "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      ],
      date: "21.6.2026",
      likes: 200,
      isShared: true,
    },
  ];

  // Moja ekipa - team shared models
  const teamModels: Model[] = [
    {
      id: 8,
      name: "Urban Development Plan",
      type: "Architecture",
      creator: { name: "Ana Novak", avatar: anaAvatar },
      sharedWith: [
        { name: "Jaz", avatar: userAvatar },
        { name: "Marko Kovač", avatar: markoAvatar },
      ],
      sharedWithTeam: true,
      image: [
        "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
      ],
      date: "20.6.2026",
      likes: 150,
    },
    {
      id: 9,
      name: "Robotic Arm System",
      type: "CAD Model",
      creator: { name: "Marko Kovač", avatar: markoAvatar },
      sharedWith: [{ name: "Eva Horvat", avatar: evaAvatar }],
      sharedWithTeam: true,
      image: [
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      ],
      date: "19.6.2026",
      likes: 89,
    },
    {
      id: 10,
      name: "Exhibition Booth Design",
      type: "Interior Design",
      creator: { name: "Eva Horvat", avatar: evaAvatar },
      sharedWith: [
        { name: "Jaz", avatar: userAvatar },
        { name: "Ana Novak", avatar: anaAvatar },
        { name: "Luka Zupan", avatar: lukaAvatar },
      ],
      sharedWithTeam: true,
      image: [
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      ],
      date: "18.6.2026",
      likes: 234,
    },
  ];

  // Javno - public models
  const publicModels: Model[] = [
    {
      id: 11,
      name: "Futuristic Headphones",
      type: "Product Design",
      creator: { name: "Ana Novak", avatar: anaAvatar },
      image: [
        "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=800&q=80",
      ],
      date: "15.6.2026",
      likes: 520,
    },
    {
      id: 12,
      name: "Modern Chair Design",
      type: "Furniture",
      creator: { name: "Marko Kovač", avatar: markoAvatar },
      image: [
        "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=800&q=80",
      ],
      date: "14.6.2026",
      likes: 380,
    },
    {
      id: 13,
      name: "Sports Car Model",
      type: "Vehicle Design",
      creator: { name: "Eva Horvat", avatar: evaAvatar },
      image: [
        "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
      ],
      date: "13.6.2026",
      likes: 890,
    },
    {
      id: 14,
      name: "Geometric Sculpture",
      type: "Art Model",
      creator: { name: "Luka Zupan", avatar: lukaAvatar },
      image: [
        "https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
      ],
      date: "12.6.2026",
      likes: 456,
    },
  ];

  const libraryIcon = (
    <svg
      className="w-5 h-5 text-slate-500"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
      />
    </svg>
  );

  const teamIcon = (
    <svg
      className="w-5 h-5 text-slate-500"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
      />
    </svg>
  );

  const publicIcon = (
    <svg
      className="w-5 h-5 text-slate-500"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
      />
    </svg>
  );

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <h1 className="text-7xl font-bold text-slate-800 mb-8 text-center">
        Knjižnica
      </h1>
      <div className="max-w-7xl mx-auto">
        <Section
          title="Moja knjižnica"
          models={myLibraryModels}
          showAddCard={true}
        />

        <Section title="Moja Ekipa" icon={teamIcon} models={teamModels} />

        <Section title="Javno" icon={publicIcon} models={publicModels} />
        <Footer></Footer>
      </div>
    </div>
  );
}
