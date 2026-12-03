import type { Metadata } from "next";
import Link from "next/link";
import TextPageLayout from "@/components/TextPageLayout";
import SideNav from "@/components/SideNav";
import { INFO_PAGES } from "@/lib/info-pages";
import { LEGAL_DOCS } from "@/lib/legal-docs";
import { SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Правовая информация",
  description: `Юридические документы интернет-магазина ${SITE_NAME} для B2B-заказов, оплаты, доставки, персональных данных и электронного документооборота.`,
  alternates: { canonical: "/about/legal" },
};

export default function LegalHubPage() {
  return (
    <TextPageLayout leftNav={<SideNav title="Информация" items={INFO_PAGES} />}>
      <h1 className="heading-caps text-3xl sm:text-5xl" data-reveal="heading">
        Правовая информация
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted" data-reveal="up" data-reveal-delay="80">
        Юридические документы интернет-магазина {SITE_NAME} (ООО «Альпарк») для B2B-заказов,
        оплаты по счёту, доставки, гарантийного обслуживания, персональных данных и электронного
        документооборота.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {LEGAL_DOCS.map((doc) => (
          <Link
            key={doc.slug}
            href={`/about/legal/${doc.slug}`}
            className="group flex flex-col border border-line bg-white p-6 transition hover:border-accent-400"
            data-reveal="up"
          >
            <h2 className="heading-caps text-base leading-snug text-ink group-hover:text-accent-600">
              {doc.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{doc.description}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-600">
              Открыть документ
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </TextPageLayout>
  );
}
