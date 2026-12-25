"use client";

import React, { useState } from "react";
import { MessageSquare, UserCheck } from "lucide-react";

type ChatSample = "fr" | "derja" | "ar";

interface ChatMessage {
  sender: "user" | "ai" | "handoff";
  text: string;
}

const SAMPLES: Record<
  ChatSample,
  {
    label: string;
    dir: "ltr" | "rtl";
    status: string;
    messages: ChatMessage[];
    handoffLabel: string;
  }
> = {
  fr: {
    label: "FR",
    dir: "ltr",
    status: "Assistant IA · En ligne",
    messages: [
      { sender: "user", text: "Bonjour, quels sont vos tarifs pour les PME ?" },
      {
        sender: "ai",
        text: "Bonjour ! Vous pouvez démarrer avec un essai gratuit de 14 jours sur le chat web et WhatsApp.",
      },
      {
        sender: "handoff",
        text: "Besoin d’un devis personnalisé ? Transfert vers un conseiller humain disponible.",
      },
    ],
    handoffLabel: "Parler à un conseiller",
  },
  derja: {
    label: "Derja",
    dir: "ltr",
    status: "Assistant IA · WhatsApp",
    messages: [
      { sender: "user", text: "Aslema, fama essai gratuit mta3 14 jours ?" },
      {
        sender: "ai",
        text: "Marhba bik ! Ey, 3andek 14 jours essai gratuit lil PME bel arabe, français w derja.",
      },
      {
        sender: "handoff",
        text: "T7eb ta7ki m3a conseiller ? Najem n7awlek tawa.",
      },
    ],
    handoffLabel: "Transfert conseiller",
  },
  ar: {
    label: "العربية",
    dir: "rtl",
    status: "مساعد ذكي · متصل",
    messages: [
      { sender: "user", text: "مرحباً، هل تدعمون المحادثة عبر واتساب والويب؟" },
      {
        sender: "ai",
        text: "أهلاً بكم! نعم، تدعم المنصة الويب وواتساب مع تجربة مجانية لمدة 14 يوماً.",
      },
      {
        sender: "handoff",
        text: "يمكنكم التحويل مباشرة إلى مستشار بشري عند الحاجة.",
      },
    ],
    handoffLabel: "التحويل إلى مستشار",
  },
};

export default function JawebniPreview() {
  const [sample, setSample] = useState<ChatSample>("fr");
  const current = SAMPLES[sample];

  return (
    <div
      className="rounded-[20px] p-4 border border-white/80 h-full flex flex-col justify-between"
      style={{
        background: "linear-gradient(155deg, rgba(255,255,255,0.88), rgba(243,237,255,0.72))",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), 0 10px 26px rgba(116,100,130,0.08)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#927e9f]/16 pb-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-white shadow-sm"
            style={{ background: "linear-gradient(145deg, #a193ce, #7869af)" }}
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold text-[#342b38] leading-tight">
              Jawebni Chat
            </p>
            <p className="text-[10.5px] text-[#7061ac]">{current.status}</p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Aperçu multilingue Jawebni"
          className="inline-flex rounded-[10px] border border-white/80 bg-white/60 p-0.5"
        >
          {(["fr", "derja", "ar"] as ChatSample[]).map((key) => {
            const active = sample === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSample(key)}
                aria-pressed={active}
                className={`rounded-[8px] px-2.5 py-1 text-[10.5px] font-medium transition-all cursor-pointer ${
                  active ? "text-white shadow-sm" : "text-[#615365] hover:text-[#342b38]"
                }`}
                style={
                  active
                    ? { background: "linear-gradient(145deg, #a193ce, #7869af)" }
                    : undefined
                }
              >
                {SAMPLES[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div dir={current.dir} className="mt-3.5 space-y-2.5 text-[12px]">
        {current.messages.map((msg, idx) => {
          if (msg.sender === "user") {
            return (
              <div key={idx} className="flex justify-end">
                <p
                  className="max-w-[85%] rounded-[14px] rounded-ee-[4px] px-3 py-2 text-white shadow-sm"
                  style={{ background: "linear-gradient(145deg, #a193ce, #7869af)" }}
                >
                  {msg.text}
                </p>
              </div>
            );
          }
          if (msg.sender === "handoff") {
            return (
              <div
                key={idx}
                className="flex items-start gap-2 rounded-[14px] border border-[#e9c0af]/80 bg-[#ffede4]/85 px-3 py-2.5 text-[#342b38]"
              >
                <UserCheck
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b86670]"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <p className="leading-snug">{msg.text}</p>
                  <span className="inline-block rounded-full bg-white/80 px-2.5 py-0.5 text-[10.5px] font-medium text-[#b86670] border border-[#b86670]/20">
                    {current.handoffLabel}
                  </span>
                </div>
              </div>
            );
          }
          return (
            <div key={idx} className="flex justify-start">
              <p className="max-w-[88%] rounded-[14px] rounded-es-[4px] border border-white/85 bg-white/82 px-3 py-2 text-[#342b38] shadow-xs">
                {msg.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
