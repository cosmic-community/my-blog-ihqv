import Link from 'next/link'
import { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  if (!post) return null

  const author = post.metadata?.author
  const categories = post.metadata?.categories || []
  const featuredImage = post.metadata?.featured_image
  const publicationDate = post.metadata?.publication_date

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        {featuredImage && (
          <div className="aspect-video overflow-hidden">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-6 flex-1 flex flex-col">
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {categories.slice(0, 2).map((cat) => (
                <span key={cat.id} className="text-xs font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                  {getMetafieldValue(cat.metadata?.name) || cat.title}
                </span>
              ))}
            </div>
          )}
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
          <div className="mt-auto flex items-center gap-3 pt-4 border-t border-gray-100">
            {author?.metadata?.profile_picture ? (
              <img
                src={`${author.metadata.profile_picture.imgix_url}?w=60&h=60&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : author ? (
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                {author.title.charAt(0)}
              </div>
            ) : null}
            <div className="flex-1 min-w-0">
              {author && (
                <p className="text-xs font-medium text-gray-900 truncate">
                  {getMetafieldValue(author.metadata?.name) || author.title}
                </p>
              )}
              {publicationDate && (
                <p className="text-xs text-gray-500">
                  {new Date(publicationDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              )}
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}