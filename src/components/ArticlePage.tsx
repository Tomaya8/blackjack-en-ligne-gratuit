import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FAQSchema from "@/components/FAQSchema";

type Props = {
  crumb: string;
  parent?: { label: string; href: string };
  title: string;
  /** Réponse directe, affichée sous le titre. */
  answer: ReactNode;
  tool?: ReactNode;
  children: ReactNode;
  faq?: { question: string; answer: string }[];
  related: { href: string; label: string }[];
  sources?: { href: string; label: string }[];
};

export default function ArticlePage({ crumb, parent, title, answer, tool, children, faq, related, sources }: Props) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, ...(parent ? [parent] : []), { label: crumb }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-5">{title}</h1>
      <div className="text-lg text-text leading-relaxed mb-8 max-w-3xl">{answer}</div>
      {tool}
      <article className="max-w-3xl">
        {children}
        {faq && <FAQSchema items={faq} />}
        {sources && (
          <section className="mb-10 text-sm">
            <h2 className="text-lg font-bold mb-2">Sources</h2>
            <ul className="space-y-1">
              {sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener" className="text-primary underline hover:text-accent-dark">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <nav aria-label="À lire aussi" className="border-t border-gray-200 pt-6">
          <h2 className="text-lg font-bold mb-3">À lire aussi</h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {related.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block border border-gray-200 rounded-lg px-4 py-3 font-medium text-primary hover:bg-gray-50">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </div>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="space-y-4 text-text-light leading-relaxed">{children}</div>
    </section>
  );
}

export function List({ items, ordered }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`${ordered ? "list-decimal" : "list-disc"} pl-5 space-y-2`}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </Tag>
  );
}

export function DataTable({ head, rows, caption }: { head: string[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border border-gray-200">
        {caption && <caption className="text-left text-sm text-text-light mb-2">{caption}</caption>}
        <thead className="bg-felt text-white">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-3 py-2.5 text-left">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-text">
          {rows.map((row, i) => (
            <tr key={i} className="even:bg-gray-50">
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-3 py-2.5 text-left font-medium">{cell}</th>
                ) : (
                  <td key={j} className="px-3 py-2.5 tabular-nums">{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
