import TeamCharts from '@/components/TeamCharts';
import TeamOverTimeChart from '@/components/TeamSpecificOverTimeChart';
import Layout from '@/components/Layout/Layout';
import styles from '@/styles/charts.module.css';

export const metadata = {
  title: 'Team charts',
  description: 'Visualize NFL team stats. Select by year, team, and stat with the playoff context',
  keywords: 'nfl team stat charts, nfl visuals team charts',
  openGraph: {
    title: 'Team charts - NFL Visuals',
    description: 'Visualize NFL team stats. Select by year, team, and stat with the playoff context',
    url: 'https://www.nflvisuals.com/team-charts',
    images: [{ url: 'https://www.nflvisuals.com/logo.png' }],
  },
};

export default function TeamChartsPage() {
  return (
    <Layout>
      <div className={styles.root}>
        <TeamCharts />
        <TeamOverTimeChart />
      </div>
    </Layout>
  );
}

