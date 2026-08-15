import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHistoriaTopic, historiaTopics } from "@/lib/historia";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () =>
  historiaTopics.map((topic) => ({ slug: topic.slug }));

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const { slug } = await params;
  const topic = getHistoriaTopic(slug);
  if (!topic) return { title: "História" };
  return {
    title: topic.title,
    description: topic.summary,
  };
};

export default async function HistoriaTopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getHistoriaTopic(slug);
  if (!topic) notFound();

  const currentIndex = historiaTopics.findIndex((item) => item.slug === slug);
  const previous = currentIndex > 0 ? historiaTopics[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < historiaTopics.length - 1
      ? historiaTopics[currentIndex + 1]
      : null;

  return (
    <article className="container-site py-10 md:py-14">
      <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">
        <Link href="/historia/" className="hover:underline">
          História
        </Link>
        {" / "}
        {topic.year}
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold text-navy md:text-5xl">
        {topic.title}
      </h1>
      <p className="mt-4 max-w-3xl text-muted">{topic.summary}</p>

      <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-ink">
        {topic.body.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>

      <nav className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:justify-between">
        {previous ? (
          <Link
            href={`/historia/${previous.slug}/`}
            className="text-sm text-navy underline-offset-4 hover:underline"
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/historia/${next.slug}/`}
            className="text-sm text-navy underline-offset-4 hover:underline sm:text-right"
          >
            {next.title} →
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
