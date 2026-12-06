import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogs } from "@/lib/blogs";

const SITE = "https://www.ogiftbangalore.com";
const title = "Fashion Design Blog | Careers & Courses in Bangalore | OGIFT";
const description =
  "Guides from OGIFT Bangalore on choosing a fashion institute, fashion courses in Bangalore and starting a fashion design career.";

const Blogs = () => (
  <>
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${SITE}/blogs`} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${SITE}/blogs`} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "OGIFT Bangalore Fashion Blog",
          url: `${SITE}/blogs`,
          description,
          publisher: { "@type": "EducationalOrganization", name: "Onati Global Institute of Fashion Technology (OGIFT)", url: SITE },
          blogPost: blogs.map((b) => ({
            "@type": "BlogPosting",
            headline: b.title,
            url: `${SITE}/blogs/${b.slug}`,
            datePublished: b.date,
          })),
        })}
      </script>
    </Helmet>
    <main className="container mx-auto max-w-5xl px-4 pt-32 pb-20">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-foreground">OGIFT Fashion Blog</h1>
        <p className="mt-4 text-muted-foreground">{description}</p>
      </header>
      <ul className="grid gap-6 md:grid-cols-3">
        {blogs.map((b) => (
          <li key={b.slug} className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <article>
              <p className="text-xs text-muted-foreground">
                <time dateTime={b.date}>{new Date(b.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</time> · {b.readMinutes} min read
              </p>
              <h2 className="mt-2 text-lg font-semibold text-foreground">
                <Link to={`/blogs/${b.slug}`} className="hover:text-primary">{b.title}</Link>
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">{b.description}</p>
              <Link to={`/blogs/${b.slug}`} className="mt-4 inline-block text-sm font-medium text-primary">Read article →</Link>
            </article>
          </li>
        ))}
      </ul>
    </main>
  </>
);

export default Blogs;
