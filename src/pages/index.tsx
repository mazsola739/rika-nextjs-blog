import type { GetStaticProps } from 'next';
import BlogPostList from '@/components/BlogPostList/BlogPostList';
import { BlogPostListProps } from '@/components/BlogPostList/BlogPostList.props';
import PageHead from '@/components/PageHead/PageHead';
import { getListPage } from '@/services/posts';

/** Pre-rendered at build time with the first page of "All Blog Posts". */
export const getStaticProps: GetStaticProps<BlogPostListProps> = async () => ({
  props: await getListPage(1),
});

/** Home page (`/`): the blog post listing. The other pages are at `/page/[page]/`. */
export default function HomePage(props: BlogPostListProps) {
  return (
    <>
      <PageHead />
      <BlogPostList {...props} />
    </>
  );
}
