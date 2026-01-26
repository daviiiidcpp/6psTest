"use client";
import React, { useState } from "react";

interface User {
  name: string;
  avatar: string;
}

export interface Model {
  id: number;
  name: string;
  type: string;
  creator: User;
  sharedWith?: User[];
  sharedWithTeam?: boolean;
  image: string | string[];
  date: string;
  likes: number;
  isShared?: boolean;
}

export default function ModelCard({ model }: { model: Model }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = Array.isArray(model.image) ? model.image : [model.image];
  const hasMultipleImages = images.length > 1;

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group transition hover:shadow-md">
      {/* Image with navigation arrows */}
      <div className="relative aspect-square bg-slate-100">
        <img
          src={images[currentImageIndex]}
          alt={`${model.name} - ${currentImageIndex + 1}`}
          className="w-full h-full object-cover"
        />
        {/* Navigation arrows - only show if multiple images */}
        {hasMultipleImages && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <svg
                className="w-4 h-4 text-slate-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <svg
                className="w-4 h-4 text-slate-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
            {/* Image indicators */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImageIndex
                      ? "bg-white w-4"
                      : "bg-white/60 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
      {/* Card info */}
      <div className="p-3">
        {/* Row 1: Avatars, Name, More */}
        <div className="flex items-center gap-3">
          {/* Icons: Editable by (creator/team) + Shared with users */}
          <div className="flex items-center -space-x-3 flex-shrink-0">
            {/* Editable by icon - Team or Creator */}
            {model.sharedWithTeam ? (
              /* Team icon (two people) */
              <div
                className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center z-10"
                title="Shared with team"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                </svg>
              </div>
            ) : (
              /* Creator avatar */
              <img
                src={model.creator.avatar}
                alt={model.creator.name}
                title={`Creator: ${model.creator.name}`}
                className="w-8 h-8 rounded-full border-white object-cover z-10"
              />
            )}
            {/* Shared with users - circular avatars */}
            {model.sharedWith &&
              model.sharedWith.length > 0 &&
              model.sharedWith
                .slice(0, 3)
                .map((user, index) => (
                  <img
                    key={index}
                    src={user.avatar}
                    alt={user.name}
                    title={`Shared with: ${user.name}`}
                    className="w-8 h-8 rounded-full border-white object-cover"
                    style={{ zIndex: 9 - index }}
                  />
                ))}
            {model.sharedWith && model.sharedWith.length > 3 && (
              <div
                className="w-8 h-8 rounded-full  border-white bg-slate-200 flex items-center justify-center text-xs text-slate-600 font-medium"
                style={{ zIndex: 0 }}
              >
                +{model.sharedWith.length - 3}
              </div>
            )}
          </div>
          {/* Name */}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-slate-800 truncate">{model.type}</p>
          </div>
          {/* Menu */}
          <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 flex-shrink-0">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
          </button>
        </div>
        {/* Row 2: Date, Likes */}
        <div className="flex items-center justify-between mt-2 px-2">
          {/* Date */}
          <p className="text-xs text-slate-400">{model.date}</p>
          {/* Likes */}
          <div className="flex items-center gap-1 text-slate-400 text-sm">
            <span>{model.likes}</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
