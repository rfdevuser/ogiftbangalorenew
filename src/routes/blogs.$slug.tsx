import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";
import { ImportedNav } from "@/components/site-nav";
import { blogs, getBlog } from "@/lib/blogs";

export const Route = createFileRoute("/blogs/$slug")({
  loader: ({ params }) => {
    const blog = getBlog(params.slug);
    if (!blog) throw notFound();
    return { blog };
  },
  head: ({ loaderData, params }) => {
    const b = loaderData?.blog;
    if (!b) return { meta: [{ title: "Article not found | OGIFT" }, { name: "robots", content: "noindex" }] };
    const url = `/blogs/${params.slug}`;
    const org = { "@type": "EducationalOrganization", name: "Onati Global Institute of Fashion Technology (OGIFT)" };
    return {
      meta: [
        { title: b.metaTitle },
        { name: "description", content: b.description },
        { name: "keywords", content: b.keywords.join(", ") },
        { property: "og:title", content: b.metaTitle },
        { property: "og:description", content: b.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "article:published_time", content: b.date },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: b.metaTitle },
        { name: "twitter:description", content: b.description },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: b.title,
            description: b.description,
            abstract: b.summary,
            datePublished: b.date,
            dateModified: b.date,
            keywords: b.keywords.join(", "),
            mainEntityOfPage: url,
            author: org,
            publisher: org,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "/" },
              { "@type": "ListItem", position: 2, name: "Blogs", item: "/blogs" },
              { "@type": "ListItem", position: 3, name: b.title, item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: b.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { blog: b } = Route.useLoaderData();
  const others = blogs.filter((x) => x.slug !== b.slug);
  return (
    <>
      <style>{capturedCSS}</style>
      <ImportedNav />
      <main className="container mx-auto max-w-3xl px-4 pt-32 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/blogs" className="hover:text-primary">Blogs</Link>
        </nav>
        <article>
          <header>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">{b.title}</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              By OGIFT Bangalore · <time dateTime={b.date}>{new Date(b.date).toLocaleDateString("en-IN", { dateStyle: "long" })}</time> ·{" "}
              {b.readMinutes} min read
            </p>
          </header>
          <aside className="mt-8 rounded-lg border-l-4 border-primary bg-muted p-5" aria-label="Key takeaway">
            <p className="font-semibold text-foreground">Quick answer</p>
            <p className="mt-2 text-foreground">{b.summary}</p>
          </aside>
          {b.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-2xl font-semibold text-foreground">{s.heading}</h2>
              {s.paragraphs.filter(Boolean).map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-muted-foreground">{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                  {s.bullets.map((x) => <li key={x}>{x}</li>)}
                </ul>
              )}
            </section>
          ))}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold text-foreground">Frequently asked questions</h2>
            <dl className="mt-4 space-y-5">
              {b.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-foreground">{f.q}</dt>
                  <dd className="mt-1 text-muted-foreground">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="mt-12 rounded-lg bg-primary p-8 text-center text-primary-foreground">
            <h2 className="text-2xl font-semibold">Admissions 2026 are open</h2>
            <p className="mt-2">Talk to a counsellor or register for your course today.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href="/register" className="rounded-md bg-background px-5 py-2 font-medium text-foreground">Register</a>
              <a href="tel:+919036928799" className="rounded-md border border-primary-foreground px-5 py-2 font-medium">Call +91 90369 28799</a>
            </div>
          </section>
        </article>
        <aside className="mt-14">
          <h2 className="text-xl font-semibold text-foreground">More articles</h2>
          <ul className="mt-4 space-y-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to="/blogs/$slug" params={{ slug: o.slug }} className="text-primary hover:underline">{o.title}</Link>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </>
  );
}
