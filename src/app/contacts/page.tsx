import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import {
  COMPANY_REQUISITES,
  SITE_ADDRESS,
  SITE_ADMIN_EMAIL,
  SITE_EMAIL,
  SITE_MANAGER_EMAIL,
  SITE_MESSENGER_PHONE,
  SITE_MESSENGER_PHONE_HREF,
  SITE_PHONE,
  SITE_PHONE_HREF,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Контакты ИМПУЛЬС Маркет: +7 (499) 322-77-09, Месенджеры/Макс: +7 (967) 097-81-22, zakaz@b2b-ups.ru, 9670978122@mail.ru. Офис и склад: г. Долгопрудный, Лихачевский проспект, д. 46, строение 1, этаж 3, помещение №8. Пн–пт 9:00–18:00.",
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
                Месенджеры/Макс:{" "}
                <a href={SITE_MESSENGER_PHONE_HREF} className="font-bold text-accent-600">
                  {SITE_MESSENGER_PHONE}
                </a>
              </p>
              <p>
                E-mail:{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="font-bold text-accent-600">
                  {SITE_EMAIL}
                </a>
              </p>
              <p>
                Почта менеджера:{" "}
                <a href={`mailto:${SITE_MANAGER_EMAIL}`} className="font-bold text-accent-600">
                  {SITE_MANAGER_EMAIL}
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
          title: "Офис и склад",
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
              <iframe
                src="https://platform.2gis.ru/api/map-constructor/widget?data=eJxFUM1OAjEYfBXyeXSD5Z_dhMNmiYukIex60RgOG1vXGthuSkGBkAiJ8ezZlzAmJshBXqF9Iz8wai_tfF9nMjMLkIpxxVnI5YhrJfgYvKsF6FnOwYNTnuiJ4uBA-rOfgfe37EuRaVxdS9QQWaIP3EqjWHVrtXrFqdWKbrlSaZYHSwdyJXOu9EF_AYyPr5XItZDZXqjjH5PuNJr0wlNC2_GtG8aE0jhlQZ3Qu2hy3o6mbugT2tjPTgi9iCY6DGjgk564T8llJ0516FPhP9CgHd-xMECdSAt_jhi5wTGh80izsIt_qv3Ave-nrdbB-1AqtHBEys3STRknWujhPh0-p4kSCUb0IBcZ4vlZxvgDeCXyexxIGFN8jKHAvJqNfTJv9tm-mHe7MluzMZ8Fs7OP5gvhznyYrV07hWrdKdiVXdvHYqEE2I1gqLkcODBK8r4ci59aFjDcX_99wjBBL3-toh8pR8hsLJffOAucQA"
                width="100%"
                height={500}
                style={{ border: 0 }}
                allowFullScreen
                title="Карта проезда 2ГИС"
              />
              <p>Адрес для навигатора: {SITE_ADDRESS}. Офис и склад — в будни с 9:00 до 18:00.</p>
            </>
          ),
        },
        {
          id: "b2b",
          title: "Для юридических лиц и ИП",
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
