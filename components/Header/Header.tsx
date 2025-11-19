import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

const Header = () => (
  <div className={styles.root}>
    <header className={styles.header}>
      <Link href="/">
        <Image height={75} width={75} src="/logo.svg" alt="NFL Visuals logo" />
        <p>NFL Visuals</p>
      </Link>
    </header>
    <nav className={styles.nav}>
      <Link href="/team-charts">Team Charts</Link>
      <Link href="/player-charts">Player Charts</Link>
    </nav>
  </div>
);

export default Header;

