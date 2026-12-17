import { Fragment, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Clock, Globe2, Lightbulb } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BackLink } from '@/components/BackLink';
import { GlobalPlayerBar } from '@/components/GlobalPlayerBar';
import { SEOHead } from '@/components/SEOHead';
import { SiteFooter } from '@/components/SiteFooter';
import { OG_IMAGE } from '@/config/site';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  blogCategory,
  blogReadMinutes,
  blogWordCount,
  getBlogPost,
  type BlogBlock,
  type BlogPost,
} from '@/data/blogPosts';
import { blogLd, blogPostingLd, breadcrumbLd, graph, organizationLd, webPageLd } from '@/lib/structuredData';
import NotFound from '@/pages/NotFound';

const BLOG_TITLE = 'CartoFM Blog – World Radio Guides, Tips, Reviews & Fun Facts';
const BLOG_DESCRIPTION =
  'Guides, tips and reviews to help you discover the best live radio stations worldwide, plus fun facts from more than a century of radio history.';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const linkClass = 'text-primary underline underline-offset-2 hover:text-primary/80';

/** Renders [label](href) links and **bold** inside a line of post text. */
const Inline = ({ text }: { text: string }) => {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href, bold] = match;
    if (bold) parts.push(<strong key={match.index} className="text-foreground">{bold}</strong>);
    else if (href.startsWith('/')) parts.push(<Link key={match.index} to={href} className={linkClass}>{label}</Link>);
    else parts.push(<a key={match.index} href={href} className={linkClass} target="_blank" rel="noopener noreferrer">{label}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
};

const Block = ({ block }: { block: BlogBlock }) => {
  switch (block.type) {
    case 'h2':
      return <h2 className="text-xl md:text-2xl font-bold text-foreground mt-8 mb-3">{block.text}</h2>;
    case 'h3':
      return <h3 className="text-lg font-semibold text-foreground mt-6 mb-2">{block.text}</h3>;
    case 'ul':
    case 'ol': {
      const List = block.type;
      return (
        <List className={`${block.type === 'ul' ? 'list-disc' : 'list-decimal'} ps-6 space-y-2 my-4 text-muted-foreground leading-relaxed`}>
          {block.items.map((item, i) => <li key={i}><Inline text={item} /></li>)}
        </List>
      );
    }
    case 'tip':
      return (
        <aside className="glass rounded-xl p-4 my-6 flex gap-3 border border-primary/20">
          <Lightbulb className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-foreground leading-relaxed"><Inline text={block.text} /></p>
        </aside>
      );
    default:
      return <p className="text-muted-foreground leading-relaxed my-4"><Inline text={block.text} /></p>;
  }
};

const PostMeta = ({ post, byline = false }: { post: BlogPost; byline?: boolean }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
    {byline && (
      <span>
        By <Link to="/who-we-are" className="hover:text-foreground underline underline-offset-2">CartoFM Editorial</Link>
      </span>
    )}
    <span className="flex items-center gap-1">
      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
      <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
    </span>
    {byline && post.dateModified && post.dateModified !== post.datePublished && (
      <span>
        Updated <time dateTime={post.dateModified}>{formatDate(post.dateModified)}</time>
      </span>
    )}
    <span className="flex items-center gap-1">
      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
      {blogReadMinutes(post)} min read
    </span>
  </div>
);

const PostCard = ({ post, headingLevel = 'h3' }: { post: BlogPost; headingLevel?: 'h2' | 'h3' }) => {
  const Heading = headingLevel;
  return (
    <article className="glass rounded-xl p-4 md:p-5 h-full flex flex-col gap-2 hover:bg-muted/40 transition-colors">
      <Link to={`/blog#${post.category}`} className="text-[11px] uppercase tracking-wider text-accent font-medium w-fit">
        {blogCategory(post.category).name}
      </Link>
      <Heading className="font-semibold text-foreground leading-snug">
        <Link to={`/blog/${post.slug}`} className="hover:text-primary">{post.title}</Link>
      </Heading>
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">{post.description}</p>
      <PostMeta post={post} />
    </article>
  );
};

const PageHeader = ({ title, backTo }: { title: string; backTo: string }) => (
  <header className="glass border-b border-border/30 sticky top-0 z-40">
    <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
      <BackLink to={backTo} />
      <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
      <p className="text-lg font-bold text-foreground truncate">{title}</p>
    </div>
  </header>
);

const BlogIndex = () => {
  const { t } = useTranslation();
  const posts = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead
        title={BLOG_TITLE}
        description={BLOG_DESCRIPTION}
        jsonLd={graph(
          organizationLd(),
          webPageLd('CollectionPage', { name: BLOG_TITLE, description: BLOG_DESCRIPTION, path: '/blog' }, { mainEntity: { '@id': 'https://cartofm.com/blog#blog' } }),
          blogLd({
            name: 'CartoFM Blog',
            description: BLOG_DESCRIPTION,
            posts: posts.map((p) => ({ headline: p.title, path: `/blog/${p.slug}`, datePublished: p.datePublished })),
          }),
          breadcrumbLd([{ name: t('nav.home'), path: '/' }, { name: 'Blog', path: '/blog' }]),
        )}
      />
      <PageHeader title="Blog" backTo="/" />
      <main className="max-w-3xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          <span className="text-gradient-primary">World radio</span> <span className="text-gradient-accent">guides, tips &amp; stories</span>
        </h1>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Guides, tips and reviews to help you discover the best radio channels worldwide, plus fun facts about radio. Ready to listen?{' '}
          <Link to="/" className={linkClass}>Spin the globe</Link>, browse <Link to="/countries" className={linkClass}>stations by country</Link> or
          pick a <Link to="/genres" className={linkClass}>genre</Link>.
        </p>

        <nav aria-label="Blog categories" className="flex flex-wrap gap-2 mb-8">
          {BLOG_CATEGORIES.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted/50">
              {c.name}
            </a>
          ))}
        </nav>

        {BLOG_CATEGORIES.map((c) => {
          const inCategory = posts.filter((p) => p.category === c.id);
          if (!inCategory.length) return null;
          return (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-heading`} className="mb-10 scroll-mt-20">
              <h2 id={`${c.id}-heading`} className="text-xl font-bold text-foreground mb-1">{c.name}</h2>
              <p className="text-sm text-muted-foreground mb-4">{c.blurb}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {inCategory.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
              </ul>
            </section>
          );
        })}
      </main>
      <SiteFooter />
      <GlobalPlayerBar />
    </div>
  );
};

const BlogArticle = ({ post }: { post: BlogPost }) => {
  const { t } = useTranslation();
  const path = `/blog/${post.slug}`;
  const category = blogCategory(post.category);
  const related = post.related.map(getBlogPost).filter((p): p is BlogPost => !!p);

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead
        title={`${post.title} – CartoFM Blog`}
        description={post.description}
        ogType="article"
        jsonLd={graph(
          organizationLd(),
          webPageLd('WebPage', { name: post.title, description: post.description, path }),
          blogPostingLd({
            headline: post.title,
            description: post.description,
            path,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            keywords: post.keywords,
            section: category.name,
            wordCount: blogWordCount(post),
            image: OG_IMAGE,
          }),
          breadcrumbLd([
            { name: t('nav.home'), path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path },
          ]),
        )}
      />
      <PageHeader title="Blog" backTo="/blog" />
      <main className="max-w-3xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-4">
          <ol className="flex flex-wrap items-center gap-1">
            <li><Link to="/" className="hover:text-foreground">{t('nav.home')}</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to={`/blog#${post.category}`} className="hover:text-foreground">{category.name}</Link></li>
          </ol>
        </nav>
        <article>
          <header className="mb-6">
            <h1 className="text-2xl md:text-4xl font-bold text-foreground leading-tight mb-3">{post.title}</h1>
            <p className="text-muted-foreground leading-relaxed mb-3">{post.description}</p>
            <PostMeta post={post} byline />
          </header>
          {post.body.map((block, i) => <Block key={i} block={block} />)}
        </article>

        <aside className="glass rounded-xl p-5 my-10 flex flex-col sm:flex-row sm:items-center gap-4">
          <Globe2 className="w-8 h-8 text-primary flex-shrink-0" aria-hidden="true" />
          <div className="flex-1">
            <p className="font-semibold text-foreground">Listen to live radio from every country</p>
            <p className="text-sm text-muted-foreground">Free, no sign-up. Spin the globe and press play.</p>
          </div>
          <Link to="/" className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Open the globe <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </aside>

        {related.length > 0 && (
          <section aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-xl font-bold text-foreground mb-4">Keep reading</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {related.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
            </ul>
            <p className="mt-6 text-sm">
              <Link to="/blog" className={linkClass}>See all blog posts</Link>
            </p>
          </section>
        )}
      </main>
      <SiteFooter />
      <GlobalPlayerBar />
    </div>
  );
};

const BlogPage = () => {
  const { slug } = useParams();
  if (!slug) return <BlogIndex />;
  const post = getBlogPost(slug);
  return post ? <BlogArticle post={post} /> : <NotFound />;
};

export default BlogPage;
