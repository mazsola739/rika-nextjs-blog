import Link from 'next/link';
import PageHead from '@/components/PageHead/PageHead';
import styles from '@/styles/NotFound.module.scss';

/** 404 page, shown for unknown URLs and for posts that do not exist. */
export default function NotFound() {
  return (
    <section className={styles['status-page']}>
      <PageHead title="Page not found" />
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link href="/" className={styles.button}>
        Back to the blog
      </Link>
    </section>
  );
}
