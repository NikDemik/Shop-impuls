import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import YandexMap from "@/components/YandexMap";
import {
  COMPANY_REQUISITES,
  SITE_ADDRESS,
  SITE_ADMIN_EMAIL,
  SITE_EMAIL,
  SITE_PHONE,
  SITE_PHONE_HREF,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Контакты ИМПУЛЬС Маркет: +7 (499) 322-77-09, zakaz@b2b-ups.ru. Склад и шоурум: г. Долгопрудный, Лихачевский проспект, д. 46, строение 1, этаж 3, помещение №8. Пн–пт 9:00–18:00.",
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <PageShell
      title="Контакты"
      lead="Отвечаем на звонки и письма в будни с 9:00 до 18:00. Подберём ИБП, подготовим КП и счёт в течение рабочего дня."
      sections={[
        {
          id: "sales",
          title: "Отдел продаж",
          content: (
            <>
              <p>
                Телефон:{" "}
                <a href={SITE_PHONE_HREF} className="font-bold text-accent-600">
                  {SITE_PHONE}
                </a>{" "}
                — пн–пт, 9:00–18:00
              </p>
              <p>
                E-mail:{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="font-bold text-accent-600">
                  {SITE_EMAIL}
                </a>
              </p>
              <p>
                Для предложений:{" "}
                <a href={`mailto:${SITE_ADMIN_EMAIL}`} className="font-bold text-accent-600">
                  {SITE_ADMIN_EMAIL}
                </a>
              </p>
            </>
          ),
        },
        {
          id: "warehouse",
          title: "Склад и шоурум",
          content: (
            <>
              <p>{SITE_ADDRESS}</p>
              <p>Режим работы: пн–пт, 9:00–18:00. Резерв товара на складе — до 5 рабочих дней.</p>
            </>
          ),
        },
        {
          id: "map",
          title: "Как нас найти",
          content: (
            <>
              <YandexMap />
              <p>Адрес для навигатора: {SITE_ADDRESS}. Склад и шоурум — в будни с 9:00 до 18:00.</p>
            </>
          ),
        },
        {
          id: "b2b",
          title: "Для юридических лиц",
          content: (
            <>
              <p>
                Работаем по договору: безналичная оплата по счёту, скидка 5% на заказ,
                закрывающие документы в течение дня. Присылайте реквизиты на{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="font-semibold text-accent-600">
                  {SITE_EMAIL}
                </a>{" "}
                — подготовим коммерческое предложение.
              </p>
              <p>
                Готовы к заказу? <Link href="/register?type=b2b" className="font-semibold text-accent-600">Регистрация B2B</Link>{" "}
                открывает безналичную оплату и персонального менеджера.
              </p>
            </>
          ),
        },
        {
          id: "price-request",
          title: "Запрос цены на модель без цены",
          content: (
            <p>
              Если в карточке модели указано «Цена по запросу» — напишите нам название
              модели и количество. Коммерческое предложение направим в течение рабочего
              дня. Крупные проекты (ЦОД, промышленные объекты) просчитываем по спецификации.
            </p>
          ),
        },
        {
          id: "requisites",
          title: "Реквизиты компании",
          content: (
            <>
              <p>{COMPANY_REQUISITES.name}</p>
              <p>ИНН: {COMPANY_REQUISITES.inn}</p>
              <p>ОГРН: {COMPANY_REQUISITES.ogrn}</p>
              <p>Юридический адрес: {COMPANY_REQUISITES.legalAddress}</p>
            </>
          ),
        },
      ]}
    />
  );
}
