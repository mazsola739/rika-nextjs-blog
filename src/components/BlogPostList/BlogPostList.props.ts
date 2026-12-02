import { BlogPostType } from '@/types/blog';

export interface BlogPostListProps {
  /** The newest posts, for "Recent Blog Posts". */
  recentPosts: BlogPostType[];
  /** The posts of the shown page of "All Blog Posts". */
  pagePosts: BlogPostType[];
  /** Number of pages of "All Blog Posts". */
  totalPages: number;
  /** The shown page of "All Blog Posts", 1-based. */
  currentPage: number;
}
