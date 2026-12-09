import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { CtaBanner } from '../../components/CtaBanner';
import { LocalityCoverage } from '../../components/LocalityCoverage';
import { PageHeader } from '../../components/PageHeader';
import { BUSINESS_INFO } from '../../config/business';
import { BLOG_POSTS } from '../../data/blogs';

export const metadata: Metadata = {
  title: 'AC Care Blogs & Guides | VR AC Technicians Chennai',
  description:
    'Helpful guides for Chennai customers on split AC servicing, water leak troubleshooting, filter cleaning, and cooling maintenance by VR AC Technicians.',
  keywords: [
    'AC service blog Chennai',
    'split AC tips Chennai',
    'AC not cooling Chennai',
    'AC water leaking fix',
    'VR AC Technicians Chennai',
  ],
};

export default function BlogsPage() {
  const [featured, ...otherPosts] = BLOG_POSTS;

  return (
    <div className="vr-page-enter">
      <PageHeader
        title="Split AC Care Guides & Blogs"
        subtitle={`Practical, easy-to-read advice from ${BUSINESS_INFO.name} to help Chennai customers keep split ACs cooling smoothly.`}
        breadcrumbLabel="Blogs"
        backgroundImage="/images/ref-ac-indoor-repair.jpg"
      />

      <section aria-labelledby="featured-guide-heading" className="site-section bg-white">
        <div className="site-container space-y-12">
          {/* Featured Editorial Article */}
          <article className="vr-surface-hover group grid overflow-hidden rounded border border-slate-200 bg-white lg:grid-cols-12">
            <div className="overflow-hidden border-b border-slate-200 bg-ice-bg lg:col-span-5 lg:border-b-0 lg:border-r">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="h-64 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] lg:h-full"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-steel">
                  <span>{featured.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-500">{featured.readTime}</span>
                </div>

                <h2
                  id="featured-guide-heading"
                  className="mt-2.5 text-2xl font-bold leading-snug text-navy-dark sm:text-3xl"
                >
                  <Link
                    href={`/blogs/${featured.slug}`}
                    className="text-navy-dark no-underline hover:text-steel"
                  >
                    {featured.title}
                  </Link>
                </h2>

                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  {featured.excerpt}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                <Link href={`/blogs/${featured.slug}`} className="site-btn-primary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Read Full Guide</span>
                </Link>
                <Link
                  href={`/services#${featured.relatedServiceId}`}
                  className="text-sm font-semibold text-steel no-underline hover:underline"
                >
                  Related: {featured.relatedServiceTitle}
                </Link>
              </div>
            </div>
          </article>

          {/* Remaining Articles in Clean Divided Directory */}
          <div>
            <h2 className="text-xl font-bold text-navy-dark sm:text-2xl">
              More Split AC Guides
            </h2>
            <p className="mt-1 text-base text-slate-600">
              Simple troubleshooting and seasonal care checklists for split ACs in Chennai.
            </p>

            <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded border border-slate-200 bg-white">
              {otherPosts.map((post) => (
                <article
                  key={post.slug}
                  className="vr-surface-hover group flex flex-col gap-6 p-6 sm:p-7 lg:flex-row lg:items-center"
                >
                  <div className="shrink-0 overflow-hidden rounded border border-slate-200 bg-ice-bg lg:w-56">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      className="h-44 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] lg:h-36"
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-steel">
                      <span>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-500">{post.readTime}</span>
                    </div>

                    <h3 className="mt-1.5 text-xl font-bold text-navy-dark">
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="text-navy-dark no-underline hover:text-steel"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-base leading-relaxed text-slate-700">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Link href={`/blogs/${post.slug}`} className="site-btn-outline">
                      <span>Read Guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LocalityCoverage />

      <CtaBanner />
    </div>
  );
}
