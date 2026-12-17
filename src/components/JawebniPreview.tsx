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
    status: "Assistant IA • En ligne",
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
    label: "Derja / Arabizi",
    dir: "ltr",
    status: "Assistant IA • WhatsApp",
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
    label: "العربية (RTL)",
    dir: "rtl",
    status: "مساعد ذكي • متصل",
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
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-300">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold text-white">Jawebni Chat Preview</p>
            <p className="text-[11px] text-teal-300">{current.status}</p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Aperçu multilingue Jawebni"
          className="inline-flex rounded-lg border border-slate-700 bg-slate-950 p-0.5"
        >
          {(["fr", "derja", "ar"] as ChatSample[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSample(key)}
              aria-pressed={sample === key}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                sample === key
                  ? "bg-teal-500 text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {SAMPLES[key].label}
            </button>
          ))}
        </div>
      </div>

      <div dir={current.dir} className="mt-3 space-y-2.5 text-xs">
        {current.messages.map((msg, idx) => {
          if (msg.sender === "user") {
            return (
              <div key={idx} className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-ee-xs bg-teal-600 px-3 py-2 text-white">
                  {msg.text}
                </p>
              </div>
            );
          }
          if (msg.sender === "handoff") {
            return (
              <div
                key={idx}
                className="flex items-start gap-2 rounded-xl border border-teal-500/30 bg-teal-950/50 px-3 py-2 text-teal-200"
              >
                <UserCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-300" aria-hidden="true" />
                <div className="space-y-1">
                  <p>{msg.text}</p>
                  <span className="inline-block rounded bg-teal-500/20 px-2 py-0.5 text-[11px] font-semibold text-teal-200">
                    {current.handoffLabel}
                  </span>
                </div>
              </div>
            );
          }
          return (
            <div key={idx} className="flex justify-start">
              <p className="max-w-[88%] rounded-2xl rounded-es-xs border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100">
                {msg.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
