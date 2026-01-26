"use client";
import React, { useState } from "react";
import {
  MoveVertical,
  CircleUserRound,
  ArrowUp,
  ArrowDown,
  ArrowUpAZ,
  ArrowDownAZ,
  Heart,
  Calendar,
} from "lucide-react";
import ModelCard, { Model } from "./ModelCard";
import AddNewCard from "./AddNewCard";

// Filled heart icon wrapper
function HeartFilled({ className }: { className?: string }) {
  return <Heart className={className} fill="currentColor" strokeWidth={0} />;
}

interface SectionProps {
  title: string;
  icon?: React.ReactNode;
  models: Model[];
  showAddCard?: boolean;
  userAvatar?: string;
  defaultExpanded?: boolean;
}

export default function Section({
  title,
  icon,
  models,
  showAddCard,
  defaultExpanded = true,
}: SectionProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [searchQuery, setSearchQuery] = useState("");
  const [memberDropdownOpen, setMemberDropdownOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [sortOption, setSortOption] = useState<string | null>(null);

  // Get unique members from all models
  const members = Array.from(
    new Map(
      models.map((model) => [model.creator.name, model.creator]),
    ).values(),
  );

  const sortOptions = [
    {
      label: "Abeceda",
      value: "alphabet-asc",
      icon: ArrowUpAZ,
    },
    {
      label: "Abeceda",
      value: "alphabet-desc",
      icon: ArrowDownAZ,
    },
    {
      label: "Popularnost",
      value: "popularity-asc",
      icon: HeartFilled,
      directionIcon: ArrowUp,
    },
    {
      label: "Popularnost",
      value: "popularity-desc",
      icon: HeartFilled,
      directionIcon: ArrowDown,
    },
    {
      label: "Datum",
      value: "date-asc",
      icon: Calendar,
      directionIcon: ArrowUp,
    },
    {
      label: "Datum",
      value: "date-desc",
      icon: Calendar,
      directionIcon: ArrowDown,
    },
  ];

  const filteredModels = models
    .filter((model) => {
      const matchesSearch =
        model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMember =
        !selectedMember || model.creator.name === selectedMember;
      return matchesSearch && matchesMember;
    })
    .sort((a, b) => {
      if (!sortOption) return 0;
      switch (sortOption) {
        case "alphabet-asc":
          return a.name.localeCompare(b.name);
        case "alphabet-desc":
          return b.name.localeCompare(a.name);
        case "popularity-asc":
          return a.likes - b.likes;
        case "popularity-desc":
          return b.likes - a.likes;
        case "date-asc":
          return (
            new Date(a.date.split(".").reverse().join("-")).getTime() -
            new Date(b.date.split(".").reverse().join("-")).getTime()
          );
        case "date-desc":
          return (
            new Date(b.date.split(".").reverse().join("-")).getTime() -
            new Date(a.date.split(".").reverse().join("-")).getTime()
          );
        default:
          return 0;
      }
    });

  return (
    <section className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 ">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-3 hover:opacity-80 transition"
        >
          <svg
            className={`w-5 h-5 text-slate-900 transition-transform ${
              isExpanded ? "rotate-180" : "rotate-90"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
          {icon && (
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
              {icon}
            </div>
          )}
          <h2 className="text-xl font-semibold text-slate-800">{title}</h2>
        </button>
        {/* Search */}

        {isExpanded && (
          <div className="flex items-center gap-2 self-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Išči"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 pl-4 pr-10 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 bg-gray-50 text-slate-900"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 bg-blue-300 rounded-lg p-1">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="white"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Filters */}
      {isExpanded && (
        <>
          <div className="flex gap-3 mb-4 ">
            <div className="relative">
              <button
                onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                className="flex items-center gap-2 px-4 min-w-[170px] py-2 rounded-lg font-bold text-sm text-black hover:bg-slate-50 transition shadow-[0_-2px_4px_rgba(0,0,0,0.1),0_2px_4px_rgba(0,0,0,0.1)]"
              >
                {sortOption ? (
                  (() => {
                    const Icon = sortOptions.find(
                      (o) => o.value === sortOption,
                    )?.icon;
                    return Icon ? (
                      <Icon className="w-4 h-4 text-black" strokeWidth={2.75} />
                    ) : null;
                  })()
                ) : (
                  <MoveVertical
                    className="w-4 h-4 text-black"
                    strokeWidth={2.75}
                  />
                )}

                {sortOption
                  ? sortOptions.find((o) => o.value === sortOption)?.label
                  : "Razvrsti"}
              </button>
              {sortDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-slate-200 rounded-lg shadow-lg z-10">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortOption(option.value);
                        setSortDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2 text-sm hover:bg-slate-100 transition ${
                        sortOption === option.value
                          ? "bg-blue-50 text-blue-600"
                          : "text-slate-700"
                      } first:rounded-t-lg last:rounded-b-lg`}
                    >
                      <span className="flex items-center gap-2 font-bold">
                        <option.icon className="w-4 h-4" strokeWidth={2.75} />
                        {option.label}
                      </span>
                      {option?.directionIcon ? (
                        <option.directionIcon
                          className="w-4 h-4"
                          strokeWidth={2.75}
                        />
                      ) : null}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Member Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setMemberDropdownOpen(!memberDropdownOpen);
                  setSortDropdownOpen(false);
                }}
                className={`flex items-center gap-2 px-4 min-w-[170px] py-2 rounded-lg font-bold text-sm transition shadow-[0_-2px_4px_rgba(0,0,0,0.1),0_2px_4px_rgba(0,0,0,0.1)] ${
                  selectedMember
                    ? "border-blue-200 bg-blue-50 text-blue-600"
                    : "border-slate-200 text-black hover:bg-slate-50"
                }`}
              >
                <CircleUserRound className="w-4 h-4" strokeWidth={2.75} />
                {selectedMember || "Deljeno"}
              </button>
              {memberDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-slate-200 z-10 min-w-[170px]">
                  <button
                    onClick={() => {
                      setSelectedMember(null);
                      setMemberDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-50 flex items-center gap-2 ${
                      !selectedMember
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-700"
                    } first:rounded-t-lg`}
                  >
                    <CircleUserRound className="w-4 h-4" strokeWidth={2.75} />
                    <span className="font-bold">Vsi</span>
                  </button>
                  {members.map((member) => (
                    <button
                      key={member.name}
                      onClick={() => {
                        setSelectedMember(member.name);
                        setMemberDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-50 flex items-center gap-2 ${
                        selectedMember === member.name
                          ? "bg-blue-50 text-blue-600"
                          : "text-slate-700"
                      } last:rounded-b-lg`}
                    >
                      <CircleUserRound className="w-4 h-4" strokeWidth={2.75} />
                      <span className="font-bold">{member.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {filteredModels.map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}
            {showAddCard && <AddNewCard />}
          </div>
        </>
      )}
    </section>
  );
}
