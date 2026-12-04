/**
 * Общие SEO-константы и хелперы (canonical, JSON-LD).
 * Базовый адрес сайта берётся из NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const SITE_NAME = "ИМПУЛЬС Маркет";
export const SITE_TITLE = "ИМПУЛЬС — источники бесперебойного питания";
export const SITE_EMAIL = "zakaz@b2b-ups.ru";
export const SITE_MANAGER_EMAIL = "9670978122@mail.ru";
export const SITE_ADMIN_EMAIL = "admin@b2b-ups.ru";
// Источник телефона: /opt/project/data/Телефоны Альпарк.xlsx (направление ИБП), проверено 2026-12-01
export const SITE_PHONE = "+7 (499) 322-77-09";
export const SITE_PHONE_HREF = "tel:+74993227709";
export const SITE_MESSENGER_PHONE = "+7 (967) 097-81-22";
export const SITE_MESSENGER_PHONE_HREF = "tel:+79670978122";
export const SITE_ADDRESS =
  "г. Долгопрудный, Лихачевский проспект, д. 46, строение 1, этаж 3, помещение №8";

/** Основные реквизиты компании (источник: docs/legal/requisites.json) */
export const COMPANY_REQUISITES = {
  name: "ООО «Альпарк»",
  inn: "5008059809",
  ogrn: "1125047017260",
  legalAddress:
    "Московская обл., г. Долгопрудный, Лихачевский проспект, д. 46, строение 1, этаж 3, помещение №8",
} as const;

/** Базовый адрес площадки-источника (изображения и файлы товаров) */
export const BASE_HOST = "https://base.sstmk.ru";

/** Абсолютная ссылка на изображение/файл из API (путь относительно корня base.sstmk.ru) */
export function baseAssetUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  const p = path.trim();
  if (!p) return null;
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${BASE_HOST}${p.startsWith("/") ? "" : "/"}${p}`;
}

export function absUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/** JSON-LD хлебных крошек: [{ name: "Главная", url: "/" }, ...] */
export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absUrl(item.url),
    })),
  };
}

/** JSON-LD Organization + LocalBusiness */
export function organizationLd() {
  const address = {
    "@type": "PostalAddress",
    addressCountry: "RU",
    addressRegion: "Московская область",
    addressLocality: "г. Долгопрудный",
    streetAddress: "Лихачевский проспект, д. 46, строение 1, этаж 3, помещение №8",
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: absUrl("/icon.svg"),
      email: [SITE_EMAIL, SITE_MANAGER_EMAIL],
      telephone: [SITE_PHONE, SITE_MESSENGER_PHONE],
      address,
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: `${SITE_NAME} — склад и офис`,
      url: SITE_URL,
      image: absUrl("/icon.svg"),
      email: [SITE_EMAIL, SITE_MANAGER_EMAIL],
      telephone: [SITE_PHONE, SITE_MESSENGER_PHONE],
      address,
      priceRange: "₽₽",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
    },
  ];
}
