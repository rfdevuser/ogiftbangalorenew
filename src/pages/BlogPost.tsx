import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogs, getBlog, type BlogCta } from "@/lib/blogs";

const SITE = "https://www.ogiftbangalore.com";
const primaryButton =
  "inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 py-2.5 text-center text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const outlineButton =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-primary bg-background px-5 py-2.5 text-center text-sm font-medium text-primary transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function CtaButtons({ ctas }: { ctas: BlogCta[] | undefined }) {
  if (!ctas?.length) return null;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {ctas.map((cta) => (
        <a
          key={`${cta.label}-${cta.href}`}
          href={cta.href}
          target={cta.external ? "_blank" : undefined}
          rel={cta.external ? "noopener noreferrer" : undefined}
          className={cta.variant === "outline" ? outlineButton : primaryButton}
        >
          {cta.label}
        </a>
      ))}
    </div>
  );
}

const BlogPost = () => {
  const { slug = "" } = useParams();
  const b = getBlog(slug);
  if (!b) return <Navigate to="/blogs" replace />;

  const url = `${SITE}/blogs/${b.slug}`;
  const org = { "@type": "EducationalOrganization", name: "Onati Global Institute of Fashion Technology (OGIFT)", url: SITE };
  const others = blogs.filter((x) => x.slug !== b.slug);

  return (
    <>
      <Helmet>
        <title>{b.metaTitle}</title>
        <meta name="description" content={b.description} />
        <meta name="keywords" content={b.keywords.join(", ")} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={b.metaTitle} />
        <meta property="og:description" content={b.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="article:published_time" content={b.date} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={b.metaTitle} />
        <meta name="twitter:description" content={b.description} />
        <script type="application/ld+json">
          {JSON.stringify({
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
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE}/blogs` },
              { "@type": "ListItem", position: 3, name: b.title, item: url },
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: b.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          })}
        </script>
      </Helmet>
      <main className="container mx-auto max-w-3xl px-4 pt-32 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/blogs" className="hover:text-primary">Blogs</Link>
        </nav>
        <article>
          <header>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">{b.title}</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              By OGIFT Bangalore · <time dateTime={b.date}>{new Date(b.date).toLocaleDateString("en-IN", { dateStyle: "long" })}</time> · {b.readMinutes} min read
            </p>
          </header>
          <aside className="mt-8 rounded-lg border-l-4 border-primary bg-muted p-5" aria-label="Key takeaway">
            <p className="font-semibold text-foreground">Quick answer</p>
            <p className="mt-2 text-foreground">{b.summary}</p>
          </aside>
          {b.introduction?.map((paragraph) => (
            <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">{paragraph}</p>
          ))}
          <CtaButtons ctas={b.ctas} />
          {b.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-2xl font-semibold text-foreground">{s.heading}</h2>
              {s.paragraphs.filter(Boolean).map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-muted-foreground">{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground" style={{ listStyleType: "disc" }}>
                  {s.bullets.map((x) => <li key={x}>{x}</li>)}
                </ul>
              )}
              {s.subsections?.map((subsection) => (
                <div key={subsection.heading} className="mt-7">
                  <h3 className="text-xl font-semibold text-foreground">{subsection.heading}</h3>
                  {subsection.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 leading-relaxed text-muted-foreground">{paragraph}</p>
                  ))}
                  {subsection.bullets && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground" style={{ listStyleType: "disc" }}>
                      {subsection.bullets.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                  <CtaButtons ctas={subsection.ctas} />
                </div>
              ))}
              {s.closingParagraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">{paragraph}</p>
              ))}
              <CtaButtons ctas={s.ctas} />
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
              <Link to="/register" className="rounded-md bg-background px-5 py-2 font-medium text-foreground">Register</Link>
              <a href="tel:+919036928799" className="rounded-md border border-primary-foreground px-5 py-2 font-medium">Call +91 90369 28799</a>
            </div>
          </section>
        </article>
        <aside className="mt-14">
          <h2 className="text-xl font-semibold text-foreground">More articles</h2>
          <ul className="mt-4 space-y-2">
            {others.map((o) => (
              <li key={o.slug}><Link to={`/blogs/${o.slug}`} className="text-primary hover:underline">{o.title}</Link></li>
            ))}
          </ul>
        </aside>
      </main>
    </>
  );
};

export default BlogPost;
