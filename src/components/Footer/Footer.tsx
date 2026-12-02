import { PORTFOLIO_URL, REPO_URL } from '@/constants/site';
import ContactDialog from '../ContactDialog/ContactDialog';
import ExternalLink from '../ExternalLink/ExternalLink';
import styles from './Footer.module.scss';

/** Like the footers of my other project pages: years and stack, a joke line, then the links. */
const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>2023–2026 · Next.js, React, TypeScript, SCSS</p>
      <p>A hundred posts in perfect Latin, and I can&apos;t read a single one.</p>
      {/* A div, not a p: the Contact me window inside it has headings and paragraphs. */}
      <div>
        <ExternalLink href={PORTFOLIO_URL} className={styles.link}>
          Portfolio
        </ExternalLink>
        {' · '}
        <ExternalLink href={REPO_URL} className={styles.link}>
          GitHub
        </ExternalLink>
        {' · '}
        <ContactDialog />
      </div>
    </footer>
  );
};

export default Footer;
