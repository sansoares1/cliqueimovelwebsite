"use client";

import { createContext, useContext } from "react";
import type React from "react";
import type { Locale } from "../../lib/i18n/locales";

// Translator function
type TFn = (k: string, p?: Record<string, string | number>) => string;

// Context exposto aos componentes cliente
type Ctx = { lang: string; t: TFn };

// 🔒 Fallback seguro (nunca quebra fora do provider)
const I18nCtx = createContext<Ctx>({ lang: "pt", t: (k) => k });

// --- Suporte a DOIS formatos de props ---
// v1: { lang, t }
type PropsV1 = { lang: string; t: TFn; children: React.ReactNode };
// v0 (teu formato atual): { locale, dict }
type PropsV0 = { locale: Locale; dict: any; children: React.ReactNode };

// Constrói t() a partir de um dicionário plano
function makeTFromDict(dict: any): TFn {
  const get = (o: any, path: string) =>
    path.split(".").reduce((acc, k) => (acc && k in acc ? acc[k] : undefined), o);
  return (key, params) => {
    let val = get(dict, key) ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        val = String(val).replace(new RegExp(`{{${k}}}`, "g"), String(v));
      }
    }
    return String(val);
  };
}

// Provider compatível com ambos os formatos
export function LangProvider(props: PropsV1 | PropsV0) {
  if ("lang" in props) {
    const { lang, t, children } = props;
    return <I18nCtx.Provider value={{ lang, t }}>{children}</I18nCtx.Provider>;
  }
  // Suporta o formato antigo: { locale, dict }
  const { locale, dict, children } = props;
  const t = makeTFromDict(dict);
  return <I18nCtx.Provider value={{ lang: locale, t }}>{children}</I18nCtx.Provider>;
}

// Hook NUNCA lança — devolve fallback se usado fora do provider
export function useI18n() {
  return useContext(I18nCtx);
}
