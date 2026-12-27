import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, ChevronRight, Phone } from 'lucide-react';
import { CtaBanner } from '../../../components/CtaBanner';
import { WhatsAppIcon } from '../../../components/WhatsAppIcon';
import { BUSINESS_INFO, getWhatsAppUrl } from '../../../config/business';
import { BLOG_POSTS, getBlogBySlug } from '../../../data/blogs';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | VR AC Technicians' };
  }
  return {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      type: 'article',
      images: [
        {
          url: post.image,
          alt: post.imageAlt,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const morePosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vractechnicians.com';
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: `${siteUrl}${post.image}`,
    keywords: post.keywords.join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blogs/${post.slug}`,
    },
    author: {
      '@type': 'Organization',
      name: BUSINESS_INFO.name,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_INFO.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/vr-logo.png`,
      },
    },
    areaServed: 'Chennai, Tamil Nadu, India',
  };

  const faqJsonLd =
    post.faqs && post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="vr-page-enter">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Editorial Article Header */}
      <section className="border-b border-slate-200 bg-ice-bg py-10 sm:py-12">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="text-slate-600 no-underline hover:text-navy-dark">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </li>
              <li>
                <Link href="/blogs" className="text-slate-600 no-underline hover:text-navy-dark">
                  Blogs
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </li>
              <li aria-current="page" className="font-semibold text-navy-dark">
                {post.category}
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-steel">
              {post.category} · {post.readTime} · {BUSINESS_INFO.city}
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-navy-dark sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-slate-700">{post.excerpt}</p>
          </div>
        </div>
      </section>

      {/* Main Article Body + Sidebar */}
      <article className="site-section bg-white">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded border border-slate-200 bg-ice-bg">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>

              <div className="mt-8 space-y-8">
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="text-2xl font-bold text-navy-dark">{section.heading}</h2>
                    <div className="mt-3 space-y-3 text-lg leading-relaxed text-slate-700">
                      {section.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5 rounded border border-slate-200 bg-ice-bg p-5">
                        {section.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-base leading-relaxed text-slate-800"
                          >
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-steel"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {post.faqs && post.faqs.length > 0 && (
                <section className="mt-10 rounded border border-slate-200 bg-ice-bg p-6">
                  <h2 className="text-xl font-bold text-navy-dark">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-4 space-y-4">
                    {post.faqs.map((faq) => (
                      <div key={faq.question} className="border-b border-slate-200 pb-4 last:border-b-0 last:pb-0">
                        <h3 className="text-base font-bold text-navy-dark">{faq.question}</h3>
                        <p className="mt-1.5 text-base leading-relaxed text-slate-700">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <div className="mt-10 border-t border-slate-200 pt-6">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 text-base font-semibold text-steel no-underline hover:underline"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to All AC Guides</span>
                </Link>
              </div>
            </div>

            {/* Right Sidebar: Related Service & More Guides */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded border border-slate-200 bg-ice-bg p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-steel">
                  Need Assistance in Chennai?
                </p>
                <h2 className="mt-1.5 text-xl font-bold text-navy-dark">
                  {post.relatedServiceTitle}
                </h2>
                <p className="mt-2 text-base text-slate-700">
                  Speak directly with {BUSINESS_INFO.name} for friendly AC service or
                  inspection.
                </p>

                <div className="mt-5 space-y-2.5">
                  <a href={BUSINESS_INFO.phoneHref} className="site-btn-warm w-full">
                    <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      `Hello VR AC Technicians, I read your guide on "${post.title}" and would like to enquire about ${post.relatedServiceTitle}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-btn-whatsapp w-full"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  <Link
                    href={`/services#${post.relatedServiceId}`}
                    className="site-btn-outline w-full"
                  >
                    <span>View {post.relatedServiceTitle}</span>
                  </Link>
                </div>
              </div>

              <div className="rounded border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-bold text-navy-dark">More AC Care Guides</h2>
                <ul className="mt-4 divide-y divide-slate-200">
                  {morePosts.map((other) => (
                    <li key={other.slug} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {other.category}
                      </p>
                      <Link
                        href={`/blogs/${other.slug}`}
                        className="mt-1 block text-base font-bold text-navy-dark no-underline hover:text-steel"
                      >
                        {other.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <CtaBanner />
    </div>
  );
}
