import type { Language } from "@/lib/i18n";

type Market = { lat: number; lon: number; names: Record<Language, string> };
export const markets: readonly Market[] = [
  { lat:40.41, lon:49.87, names:{ az:"Bakı", en:"Baku", ru:"Баку" } },
  { lat:51.51, lon:-0.13, names:{ az:"London", en:"London", ru:"Лондон" } },
  { lat:40.71, lon:-74.01, names:{ az:"Nyu-York", en:"New York", ru:"Нью-Йорк" } },
  { lat:25.20, lon:55.27, names:{ az:"Dubay", en:"Dubai", ru:"Дубай" } },
  { lat:35.68, lon:139.69, names:{ az:"Tokio", en:"Tokyo", ru:"Токио" } },
];

export const atlasLabels = {
  az: { label:"Qlobal maliyyə", rotate:"Qlobusu fırlat", center:"Maliyyə mərkəzləri", browse:"Bölmələri kəşf et", news:"Son xəbərlər", country:"Azərbaycan" },
  en: { label:"Global finance", rotate:"Rotate the globe", center:"Financial centres", browse:"Explore topics", news:"Latest news", country:"Azerbaijan" },
  ru: { label:"Мировые финансы", rotate:"Повернуть глобус", center:"Финансовые центры", browse:"Все разделы", news:"Новости", country:"Азербайджан" },
};
