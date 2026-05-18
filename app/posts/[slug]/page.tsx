// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getMetafieldValue } from '@/lib/cosmic'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const author = post.metadata?.author
  const categories = post.metadata?.categories || []
  const tags = post.metadata?.tags
    ? post.metadata.tags.split(',').map((t) => t.trim()).filter(Boolean)
    : []

  return (
    <article className="max-w-4xl mx-auto px-4 py-16">
      {/* Categories */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="text-xs font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full hover:bg-indigo-100 transition-colors"
            >
              {getMetafieldValue(cat.metadata?.name) || cat.title}
            </Link>
          ))}
        </div>
      )}

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
        {post.title}
      </h1>

      {/* Meta */}
      <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
            {author.metadata?.profile_picture && (
              <img
                src={`${author.metadata.profile_picture.imgix_url}?w=100&h=100&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </p>
              {post.metadata?.publication_date && (
                <p className="text-xs text-gray-500">
                  {new Date(post.metadata.publication_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              )}
            </div>
          </Link>
        )}
      </div>

      {/* Featured Image */}
      {post.metadata?.featured_image && (
        <div className="rounded-2xl overflow-hidden mb-12">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-auto"
          />
        </div>
      )}

      {/* Content */}
      {post.metadata?.content && (
        <div
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-indigo-600 prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: post.metadata.content }}
        />
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Back link */}
      <div className="mt-12">
        <Link href="/posts" className="text-indigo-600 hover:text-indigo-800 font-medium">
          ← Back to all posts
        </Link>
      </div>
    </article>
  )
}