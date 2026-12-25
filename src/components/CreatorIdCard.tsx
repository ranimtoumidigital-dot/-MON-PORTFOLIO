"use client";

import React, { useState } from "react";
import { RotateCw, Check } from "lucide-react";
import type { PortfolioContent } from "@/data/portfolio";

interface CreatorIdCardProps {
  card: PortfolioContent["about"]["idCard"];
  isRtl: boolean;
}

export default function CreatorIdCard({ card, isRtl }: CreatorIdCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [lockFrontOnHover, setLockFrontOnHover] = useState(false);

  const handleToggle = () => {
    if (flipped) {
      setFlipped(false);
      setLockFrontOnHover(true);
    } else {
      setFlipped(true);
      setLockFrontOnHover(false);
    }
  };

  const labelBasedIn = isRtl ? "الموقع" : card.badgeTitle === "PROFIL ID" ? "BASÉE À" : "BASED IN";
  const labelExp = isRtl ? "الشهادة" : card.badgeTitle === "PROFIL ID" ? "DIPLÔME" : "DIPLOMA";
  const bottomCaption = isRtl
    ? "لمسة شخصية. والكثير من الاستراتيجية."
    : card.badgeTitle === "PROFIL ID"
    ? "UN PEU DE PERSONNALITÉ. BEAUCOUP DE STRATÉGIE."
    : "A LITTLE PERSONALITY. A LOT OF STRATEGY.";

  return (
    <div className="w-full max-w-[330px] flex flex-col items-center mx-auto">
      {/* Lanyard strap + metal clip */}
      <div className="relative flex flex-col items-center -mb-[14px] z-20 pointer-events-none select-none">
        <div
          className="w-6 h-14 rounded-t-sm"
          style={{
            background:
              "linear-gradient(180deg, rgba(161,147,206,0.08) 0%, rgba(154,138,200,0.68) 45%, rgba(120,105,175,0.88) 100%)",
          }}
        />
        <div
          className="w-7 h-8 rounded-[6px] border border-[#92889c]/45 flex items-center justify-center shadow-sm -mt-1"
          style={{
            background: "linear-gradient(180deg, #e7e4ea 0%, #c8c3cf 55%, #b2acba 100%)",
          }}
        >
          <div className="w-4 h-5 rounded-[3px] bg-white/85 shadow-inner border border-black/5" />
        </div>
      </div>

      {/* Flippable ID Card — front face is in normal flow so it never collapses */}
      <button
        type="button"
        onClick={handleToggle}
        onMouseLeave={() => setLockFrontOnHover(false)}
        aria-pressed={flipped}
        aria-label={`${card.name} — ${card.frontHint}`}
        className={`id-card-wrapper group relative block w-[300px] sm:w-[320px] rounded-[22px] text-start cursor-pointer focus-visible:outline-offset-4 bg-transparent p-0 border-0 ${
          flipped ? "is-flipped" : ""
        } ${lockFrontOnHover ? "is-click-locked-front" : ""}`}
        style={{
          boxShadow:
            "0 24px 54px rgba(116, 100, 130, 0.14), 0 4px 14px rgba(116, 100, 130, 0.06)",
        }}
      >
        {/* Front Face (relative = defines exact card width & height) */}
        <div
          className="relative w-full rounded-[22px] overflow-hidden border border-white/95 flex flex-col"
          style={{
            background: "linear-gradient(175deg, #fffdfb 0%, #faf5f7 55%, #f3edf7 100%)",
          }}
        >
          {/* Dusty-rose top band */}
          <div
            className="h-[52px] px-5 pt-2 flex items-center justify-between"
            style={{
              background: "linear-gradient(95deg, #d8a299 0%, #c48b93 52%, #b0738b 100%)",
            }}
          >
            <span
              className="text-[10px] tracking-[0.18em] uppercase text-white/95 font-medium"
              style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
            >
              {card.badgeTitle}
            </span>
            <span
              className="text-[19px] leading-none text-white/90 select-none"
              aria-hidden="true"
            >
              ✳
            </span>
          </div>

          {/* Card Body */}
          <div className="px-6 pt-7 pb-5 flex flex-col items-center">
            {/* Rounded-square lavender photo block with circular ring & peach sticker */}
            <div className="relative w-[178px] h-[178px] rounded-[18px] bg-[#f1eaf8] flex items-center justify-center mb-6">
              {/* Thin violet circle outline */}
              <div
                className="w-[146px] h-[146px] rounded-full border border-[#7869af]/70 flex items-center justify-center"
                aria-hidden="true"
              >
                <div className="w-[132px] h-[132px] rounded-full overflow-hidden border-2 border-white shadow-sm bg-[#e9e0f2]">
                  <img
                    src="/images/ranim-portrait.png"
                    alt={card.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Circular peach sticker badge */}
              <div
                className="absolute -right-5 bottom-4 w-[68px] h-[68px] rounded-full flex items-center justify-center text-center shadow-md rotate-[11deg] border border-white/60"
                style={{
                  background: "radial-gradient(circle at 30% 25%, #ffe9dc 0%, #f5cdb8 65%, #ebbfa8 100%)",
                  boxShadow: "0 8px 18px rgba(184, 102, 112, 0.16)",
                }}
              >
                <span
                  className="text-[8.5px] leading-[1.25] font-medium tracking-[0.09em] uppercase text-[#564454] whitespace-pre-line"
                  style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                >
                  {card.sticker}
                </span>
              </div>
            </div>

            {/* Name & Subtitle */}
            <div className="text-center">
              <h3 className="text-[27px] font-medium tracking-[-0.035em] text-[#342b38] leading-tight">
                {card.name}
              </h3>
              <p className="text-[12px] text-[#7c6d82] mt-1.5 leading-snug">
                {card.role}
              </p>
            </div>

            {/* Hairline divider + 2-row metadata */}
            <div className="w-full border-t border-[#927e9f]/18 mt-6 pt-4 space-y-2.5">
              <div className="grid grid-cols-[1fr_1.15fr] items-center gap-2 text-[9.5px] tracking-[0.12em] uppercase">
                <span
                  className="text-[#8d7d92]"
                  style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                >
                  {labelBasedIn}
                </span>
                <span
                  className="text-[#342b38] font-medium text-start"
                  style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                >
                  {card.location}
                </span>
              </div>
              <div className="grid grid-cols-[1fr_1.15fr] items-center gap-2 text-[9.5px] tracking-[0.12em] uppercase">
                <span
                  className="text-[#8d7d92]"
                  style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                >
                  {labelExp}
                </span>
                <span
                  className="text-[#342b38] font-medium text-start"
                  style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                >
                  {card.diploma}
                </span>
              </div>
            </div>

            {/* Barcode + Italic Lavender Signature */}
            <div className="w-full mt-7 flex items-end justify-between gap-4">
              <div className="flex items-stretch gap-[2px] h-[26px] opacity-85" aria-hidden="true">
                {[3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 1, 2, 1, 3, 1, 2, 1].map((w, idx) => (
                  <span
                    key={idx}
                    className="bg-[#342b38]"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
              <span
                className="text-[30px] leading-none text-[#7061ac] select-none"
                style={{
                  fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-serif)",
                  fontStyle: isRtl ? "normal" : "italic",
                }}
              >
                {card.signature}
              </span>
            </div>

            {/* Bottom Flip Hint */}
            <span
              className="mt-6 text-[8.5px] tracking-[0.15em] uppercase text-[#8f7f94] inline-flex items-center gap-1.5"
              style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
            >
              <span>{card.frontHint}</span>
              <RotateCw className="w-2.5 h-2.5" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Back Face (purple gradient revealed with circle clip-path on hover/click) */}
        <div
          className="id-card-face-back absolute inset-0 rounded-[22px] overflow-hidden border border-white/55 p-6 flex flex-col justify-between text-white"
          style={{
            background: "linear-gradient(145deg, #a193ce 0%, #7869af 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[9.5px] tracking-[0.16em] uppercase text-white/85"
              style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
            >
              {card.backTag}
            </span>
            <img
              src="/images/ranim-logo-white.png"
              alt="Logo Ranim Toumi"
              className="h-9 w-auto object-contain opacity-95"
            />
          </div>

          <div>
            <h4 className="text-[24px] font-medium leading-[1.14] tracking-[-0.03em] mb-4">
              {card.backTitle}
            </h4>
            <ul className="space-y-3">
              {card.backPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13px] leading-snug text-white/95">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-white" aria-hidden="true" />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-white/20 flex items-center justify-between text-[9.5px] tracking-[0.12em] uppercase text-white/85">
            <span>{card.location}</span>
            <span className="inline-flex items-center gap-1">
              <RotateCw className="w-3 h-3" aria-hidden="true" />
              {card.backHint}
            </span>
          </div>
        </div>
      </button>

      {/* Subtle caption under card */}
      <p
        className="mt-6 text-[8.5px] tracking-[0.18em] uppercase text-[#827184] text-center"
        style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
      >
        {bottomCaption}
      </p>
    </div>
  );
}
