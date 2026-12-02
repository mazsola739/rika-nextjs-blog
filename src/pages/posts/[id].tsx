import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from '@/components/Icons/Icons';
import PageHead from '@/components/PageHead/PageHead';
import Tag from '@/components/Tag/Tag';
import { getPost, getPosts } from '@/services/posts';
import styles from '@/styles/PostPage.module.scss';
import { BlogPostType } from '@/types/blog';
import { capitalize, formatDate, formatNumber, truncate } from '@/utils/helpers';

type PostPageProps = { post: BlogPostType };

/** Every post page is pre-rendered at build time; any other id is a 404. */
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return { paths: posts.map((post) => ({ params: { id: String(post.id) } })), fallback: false };
};

export const getStaticProps: GetStaticProps<PostPageProps, { id: string }> = async ({ params }) => {
  const post = await getPost(Number(params?.id));
  return post ? { props: { post } } : { notFound: true };
};

/** Post detail page (`/posts/[id]/`). */
export default function PostPage({ post }: PostPageProps) {
  const title = capitalize(post.title);
  const description = truncate(capitalize(post.description), 160);

  return (
    <article className={styles.post}>
      <PageHead title={title} description={description} />
      {/* The preview when the post is shared. */}
      <Head>
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={post.image} />
      </Head>

      <Link href="/" className={styles.back}>
        <ArrowLeft aria-hidden="true" /> All posts
      </Link>

      <p className={styles.meta}>
        <time dateTime={post.date}>{formatDate(post.date)}</time> • {formatNumber(post.views)} views • {post.readingTime}
      </p>

      <h2 className={styles.title}>{title}</h2>

      <Image src={post.image} alt={post.title} width={800} height={400} sizes="(min-width: 840px) 800px, 100vw" priority className={styles.image} />

      <p className={styles.body}>{capitalize(post.description)}</p>

      <ul className={styles.tags} aria-label="Tags">
        {post.tags.map((tag) => (
          <li key={tag}>
            <Tag tag={tag} />
          </li>
        ))}
      </ul>
    </article>
  );
}
