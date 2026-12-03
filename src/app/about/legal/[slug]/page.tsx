import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TextPageLayout from "@/components/TextPageLayout";
import SideNav from "@/components/SideNav";
import { PageSection } from "@/components/PageShell";
import { LEGAL_DOCS, LEGAL_DOCS_MAP, LEGAL_NAV_ITEMS } from "@/lib/legal-docs";
import { SITE_NAME } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LEGAL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = LEGAL_DOCS_MAP.get(slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: `${doc.description} Интернет-магазин ${SITE_NAME}.`,
    alternates: { canonical: `/about/legal/${doc.slug}` },
  };
}

export default async function LegalDocumentPage({ params }: Props) {
  const { slug } = await params;
  const doc = LEGAL_DOCS_MAP.get(slug);
  if (!doc) notFound();

  const related = doc.relatedSlugs
    .map((s) => LEGAL_DOCS_MAP.get(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <TextPageLayout
      leftNav={<SideNav title="Правовые документы" items={LEGAL_NAV_ITEMS} />}
      toc={doc.sections.map((s) => ({ id: s.id, title: s.title }))}
    >
      <div className="mb-4">
        <Link
          href="/about/legal"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted transition hover:text-accent-600"
        >
          ← Все документы
        </Link>
      </div>

      <h1 className="heading-caps text-3xl sm:text-5xl" data-reveal="heading">
        {doc.title}
      </h1>

      <div
        className="mt-6 grid gap-4 border border-line bg-white p-5 text-sm sm:grid-cols-2"
        data-reveal="up"
        data-reveal-delay="80"
      >
        <div>
          <div className="label-caps text-muted">Дата вступления в силу</div>
          <div className="mt-1 font-medium text-ink">{doc.effectiveDate}</div>
        </div>
        <div>
          <div className="label-caps text-muted">Область применения</div>
          <div className="mt-1 text-muted">{doc.scope}</div>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {doc.sections.map((section, idx) => (
          <PageSection
            key={section.id}
            id={section.id}
            title={`${idx + 1}. ${section.title}`}
          >
            {section.paragraphs.map((p, pIdx) => (
              <p key={pIdx}>{p}</p>
            ))}
          </PageSection>
        ))}

        {related.length > 0 && (
          <div className="border border-line bg-white p-6 sm:p-8" data-reveal="up">
            <h2 className="heading-caps text-lg">Связанные документы</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    href={`/about/legal/${rel.slug}`}
                    className="inline-block border border-line px-4 py-2 text-sm font-medium text-ink transition hover:border-accent-400 hover:text-accent-600"
                  >
                    {rel.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </TextPageLayout>
  );
}
