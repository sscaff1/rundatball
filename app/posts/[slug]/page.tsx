import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/Layout/Layout';
import MdxContent from '@/components/MdxContent';
import styles from '@/styles/post.module.css';
import { postFilePaths, prepareMdx } from '@/utils/mdxUtils';
import { Metadata } from 'next';

const url = 'https://www.nflvisuals.com/posts/';
const urlImgBase = 'https://www.nflvisuals.com';

const titleAppendix = ' - NFL Visuals';

export async function generateStaticParams() {
  return postFilePaths
    .map((filepath) => filepath.replace(/\.mdx?$/, ''))
    .map((slug) => ({ slug: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { frontmatter } = await prepareMdx(`${slug}.mdx`);
  const title = (frontmatter.title as string) + titleAppendix;
  const description = frontmatter.description as string;
  const urlPath = url + slug;

  return {
    title,
    description,
    keywords: frontmatter.keywords as string | undefined,
    openGraph: {
      title,
      description,
      url: urlPath,
      images: [{ url: urlImgBase + (frontmatter.imgDetails as string | undefined) }],
    },
    alternates: {
      canonical: urlPath,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { code, frontmatter } = await prepareMdx(`${slug}.mdx`);

  return (
    <Layout>
      <div className={styles.root}>
        <header className={styles.header}>
          <nav>
            <Link href="/">Go back home</Link>
          </nav>
        </header>
        <div className={styles.title}>
          <h1>{frontmatter.title as string}</h1>
          <p>Published {frontmatter.date as string}</p>
          {frontmatter.description && (
            <p className="description">{frontmatter.description as string}</p>
          )}
          {frontmatter.img && (
            <div className={styles.imgWrap}>
              <Image
                src={frontmatter.imgDetails as string}
                fill
                style={{ objectFit: 'cover' }}
                alt={frontmatter.imgAltDetails as string}
              />
            </div>
          )}
        </div>
        <main className={styles.body}>
          <MdxContent code={code} />
        </main>
      </div>
    </Layout>
  );
}

