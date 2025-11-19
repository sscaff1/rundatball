import Layout from '@/components/Layout/Layout';
import styles from '@/styles/charts.module.css';

export const metadata = {
  title: 'Player charts coming soon',
  description: 'Coming soon. NFL player stats in charts. Visually see individual player statistics.',
  keywords: 'nfl team stat charts, nfl visuals team charts',
  openGraph: {
    title: 'Player charts coming soon - NFL Visuals',
    description: 'Coming soon. NFL player stats in charts. Visually see individual player statistics.',
    url: 'https://www.nflvisuals.com/player-charts',
    images: [{ url: 'https://www.nflvisuals.com/logo.png' }],
  },
};

export default function PlayerChartsPage() {
  return (
    <Layout>
      <div className={styles.coming}>
        <h2>Coming Soon</h2>
      </div>
    </Layout>
  );
}

