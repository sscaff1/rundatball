import Layout from '@/components/Layout/Layout';
import Post from '@/components/Post/Post';
import styles from '@/styles/posts.module.css';
import { prepareMdx, postFilePaths } from '@/utils/mdxUtils';

export const metadata = {
  title: 'NFL Visuals - Visualize NFL data',
  description:
    'NFL data visuals, interactive charts, and blogs with NFL content you cannot find anywhere else.',
  keywords: 'nfl charts, nfl visual data, nfl visualize data, nfl visual data blog',
  openGraph: {
    title: 'NFL Visuals - Visualize NFL data',
    description:
      'NFL data visuals, interactive charts, and blogs with NFL content you cannot find anywhere else.',
    url: 'https://www.nflvisuals.com',
    images: [{ url: 'https://www.nflvisuals.com/logo.png' }],
  },
};

export default async function Index() {
  const postPromises = postFilePaths.map(async (filePath) => {
    const allData = await prepareMdx(filePath);
    return {
      data: allData.frontmatter,
      filePath,
    };
  });

  const posts = await Promise.all(postPromises);

  return (
    <Layout>
      <div className={styles.root}>
        {posts.map((post) => (
          <Post
            key={post.filePath}
            slug={post.filePath.replace(/\.mdx?$/, '')}
            title={post.data.title as string}
            description={post.data.description as string}
            date={post.data.date as string}
            img={post.data.img as string | undefined}
            imgAlt={post.data.imgAlt as string | undefined}
          />
        ))}
      </div>
    </Layout>
  );
}

