"use client";

import React, { useMemo, useState } from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import type { PortfolioContent, SkillCategory } from "@/data/portfolio";

interface ExpertiseSectionProps {
  content: PortfolioContent["expertise"];
  isRtl: boolean;
}

const TILE_TONE_CLASSES = ["pastel-tile-1", "pastel-tile-2", "pastel-tile-3"];
const SYMBOL_TONE_CLASSES = ["pastel-symbol-1", "pastel-symbol-2", "pastel-symbol-3"];

export default function ExpertiseSection({ content, isRtl }: ExpertiseSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(content.tiles[0]?.id ?? "");

  const visibleTiles = useMemo(() => {
    if (activeCategory === "all") return content.tiles;
    return content.tiles.filter((tile) => tile.category === activeCategory);
  }, [activeCategory, content.tiles]);

  const selectedTile = useMemo(() => {
    return (
      visibleTiles.find((t) => t.id === selectedId) ??
      content.tiles.find((t) => t.id === selectedId) ??
      visibleTiles[0] ??
      content.tiles[0]
    );
  }, [visibleTiles, selectedId, content.tiles]);

  const selectedToneIdx =
    Math.max(
      0,
      content.tiles.findIndex((t) => t.id === selectedTile?.id)
    ) % 3;

  return (
    <section id="skills" className="section-pad relative z-10">
      <div className="container-editorial">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal">
          <div>
            <p className="tag-mono mb-3">{content.eyebrow}</p>
            <h2 className="display-h2">
              {content.titleStart}{" "}
              <span className="font-editorial-italic">{content.titleAccent}</span>
            </h2>
          </div>
          <p className="text-[15px] text-[#615365] max-w-md leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        {/* Category filter pills */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8 reveal"
          role="tablist"
          aria-label={content.eyebrow}
        >
          {content.filters.map((filter) => {
            const active = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(filter.id);
                  const first =
                    filter.id === "all"
                      ? content.tiles[0]
                      : content.tiles.find((t) => t.category === filter.id);
                  if (first) setSelectedId(first.id);
                }}
                className={`px-4 py-2.5 rounded-[12px] text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "text-white"
                    : "glass-panel-soft text-[#615365] hover:text-[#342b38]"
                }`}
                style={
                  active
                    ? {
                        background: "var(--accent-grad)",
                        border: "1px solid rgba(255,255,255,0.55)",
                        boxShadow: "var(--accent-shadow)",
                      }
                    : undefined
                }
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Periodic-table-style grid + Sticky inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 reveal">
            {visibleTiles.map((tile, idx) => {
              const globalIdx = content.tiles.findIndex((t) => t.id === tile.id);
              const tone = (globalIdx >= 0 ? globalIdx : idx) % 3;
              const isSelected = selectedTile?.id === tile.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => setSelectedId(tile.id)}
                  aria-pressed={isSelected}
                  className={`${TILE_TONE_CLASSES[tone]} group rounded-[16px] p-4 text-start flex flex-col justify-between min-h-[126px] transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "ring-2 ring-[#7869af] -translate-y-1 shadow-lg"
                      : "hover:-translate-y-1 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start justify-between w-full gap-2">
                    <span
                      className={`text-[30px] leading-none font-medium tracking-[-0.04em] ${SYMBOL_TONE_CLASSES[tone]}`}
                      style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
                    >
                      {tile.symbol}
                    </span>
                    <span
                      className="text-[9px] text-[#827184] tracking-[0.12em]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {tile.code}
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-[13.5px] font-medium text-[#342b38] leading-snug">
                      {tile.name}
                    </p>
                    <p
                      className="text-[9.5px] text-[#827184] mt-1 tracking-[0.06em] uppercase"
                      style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                    >
                      {tile.level}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Inspector */}
          {selectedTile && (
            <aside
              aria-live="polite"
              className="glass-panel rounded-[22px] p-6 lg:sticky lg:top-28 reveal"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="tag-mono">{content.inspectorLabel}</span>
                <span
                  className="text-[10px] text-[#827184]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  #{selectedTile.code}
                </span>
              </div>

              <div
                className={`${TILE_TONE_CLASSES[selectedToneIdx]} rounded-[18px] p-5 mb-5 flex items-center justify-between`}
              >
                <div>
                  <span
                    className={`block text-[44px] leading-none ${SYMBOL_TONE_CLASSES[selectedToneIdx]}`}
                    style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
                  >
                    {selectedTile.symbol}
                  </span>
                  <span className="text-[11px] font-medium text-[#615365] mt-1 block">
                    {selectedTile.categoryLabel}
                  </span>
                </div>
                <Sparkles
                  className={`w-6 h-6 opacity-75 ${SYMBOL_TONE_CLASSES[selectedToneIdx]}`}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-[24px] font-medium tracking-[-0.03em] text-[#342b38] leading-tight">
                {selectedTile.name}
              </h3>
              <p className="text-[12px] text-[#7061ac] font-medium mt-1">
                {selectedTile.level}
              </p>

              <p className="text-[14px] text-[#615365] leading-relaxed mt-4">
                {selectedTile.description}
              </p>

              <div className="mt-5 pt-4 border-t border-[#927e9f]/16">
                <p className="tag-mono mb-2.5">{content.appliedLabel}</p>
                <ul className="space-y-2">
                  {selectedTile.appliedIn.map((place) => (
                    <li
                      key={place}
                      className="flex items-center gap-2 text-[13px] text-[#342b38]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#7061ac] shrink-0" aria-hidden="true" />
                      <span>{place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
