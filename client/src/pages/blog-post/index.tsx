import { useEffect, useState } from 'react';
import { useRoute, Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { blogPosts, BlogPost } from '@/data/blog-posts';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

const BlogPostPage = () => {
  const [, params] = useRoute('/blog/:id');
  const postId = params?.id;
  const [post, setPost] = useState<BlogPost | null>(null);
  const [content, setContent] = useState<string>('');

  useEffect(() => {
    if (postId) {
      const foundPost = blogPosts.find(p => p.id === postId);
      if (foundPost) {
        setPost(foundPost);
        // Convert markdown to HTML
        const html = convertMarkdownToHtml(foundPost.content);
        setContent(html);
      }
    }
  }, [postId]);

  // Function to convert markdown to HTML
  const convertMarkdownToHtml = (markdown: string): string => {
    let html = markdown
      // Process headings
      .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>')
      .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-bold mt-6 mb-3">$1</h2>')
      .replace(/^### (.*$)/gm, '<h3 class="text-xl font-bold mt-5 mb-2">$1</h3>')
      
      // Process lists
      .replace(/^\s*- (.*$)/gm, '<li class="ml-6 mb-2">$1</li>')
      .replace(/<\/li>\n<li/g, '</li><li')
      .replace(/(<li.*<\/li>)/g, '<ul class="list-disc my-4">$1</ul>')
      
      // Process paragraphs (must be after lists and headings)
      .replace(/^(?!<h|<ul|<li)(.+$)/gm, '<p class="mb-4 text-gray-700 dark:text-gray-300">$1</p>')
      
      // Process bold
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      
      // Process italic
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      
      // Process code blocks
      .replace(/```([\s\S]*?)```/g, '<pre class="bg-gray-100 dark:bg-gray-800 p-4 rounded-md my-4 overflow-x-auto"><code>$1</code></pre>')
      
      // Process inline code
      .replace(/`([^`]+)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm">$1</code>')
      
      // Clean up empty lines
      .replace(/<p><\/p>/g, '');
      
    return html;
  };

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Post Not Found</h2>
          <p className="mb-6">The blog post you're looking for doesn't exist or has been removed.</p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back button */}
        <Link href="/#blog">
          <Button variant="outline" className="mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Button>
        </Link>
        
        {/* Article header */}
        <div className="mb-12">
          <div className="flex items-center mb-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">{post.date}</span>
            <span className="mx-2 text-gray-300 dark:text-gray-700">•</span>
            <span className="text-sm font-medium text-primary-600 dark:text-primary-400">{post.category}</span>
          </div>
          <h1 className="text-4xl font-bold mb-6">{post.title}</h1>
        </div>
        
        {/* Featured image */}
        <div className="relative h-80 md:h-96 mb-8 rounded-xl overflow-hidden">
          <img 
            src={post.imageUrl} 
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Article content */}
        <div 
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-p:text-gray-700 dark:prose-p:text-gray-300"
          dangerouslySetInnerHTML={{ __html: content }}
        />
        
        {/* Article footer */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-wrap justify-between items-center">
            <Link href="/#blog">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
            
            <div className="flex space-x-4 mt-4 sm:mt-0">
              <Button variant="outline" className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.354 5.646a.5.5 0 0 0-.708 0L11.5 11.793l-4.146-4.147a.5.5 0 0 0-.708.708l4.5 4.5a.5.5 0 0 0 .708 0l6.5-6.5a.5.5 0 0 0 0-.708Z" />
                </svg>
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
