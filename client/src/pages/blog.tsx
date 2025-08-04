import { blogPosts } from '@/data/blog-posts';
import { Blog8 } from '@/components/blocks/blog8';

// Format blog posts for Blog8 component
const blog8Posts = blogPosts.map(post => ({
  id: post.id,
  title: post.title,
  summary: post.excerpt,
  label: post.category,
  author: "Author", // Add default author since it's not in the original data
  published: post.date,
  url: `/blog/${post.id}`,
  image: post.imageUrl,
  tags: [post.category],
}));

const Blog = () => {
  return (
    <section id="blog">
      {/* Use the Blog8 component */}
      <Blog8
        heading="From The Blog"
        description="Insights, tutorials, and experiences from my journey in data engineering and technology"
        posts={blog8Posts.slice(0, 2)} // Limiting to 2 posts as requested
      />
    </section>
  );
};

export default Blog;
