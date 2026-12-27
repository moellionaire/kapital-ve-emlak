import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

const translationCache = new Map<string, unknown>();

export function useLocalizedContent<T>(source: T): T {
  const { language } = useLanguage();
  const [content, setContent] = useState<T>(source);
  const cacheKey = language === "az" ? "az" : `${language}:${JSON.stringify(source)}`;

  useEffect(() => {
    if (language === "az") {
      setContent(source);
      return;
    }

    const cached = translationCache.get(cacheKey);
    if (cached !== undefined) {
      setContent(cached as T);
      return;
    }

    const controller = new AbortController();
    let active = true;
    setContent(source);

    fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: source, language }),
      signal: controller.signal,
    })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Translation unavailable")))
      .then((data: { content?: T }) => {
        if (active && data.content !== undefined) {
          translationCache.set(cacheKey, data.content);
          setContent(data.content);
        }
      })
      .catch(() => {
        if (active) setContent(source);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [cacheKey, language, source]);

  return content;
}
