// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAuthorBySlug, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) notFound()

  const posts = await getPostsByAuthor(author.id)

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Author Header */}
      <div className="text-center mb-16 pb-12 border-b border-gray-200">
        {author.metadata?.profile_picture ? (
          <img
            src={`${author.metadata.profile_picture.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
            alt={author.title}
            className="w-32 h-32 rounded-full object-cover mx-auto mb-6"
          />
        ) : (
          <div className="w-32 h-32 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-4xl font-bold mx-auto mb-6">
            {author.title.charAt(0)}
          </div>
        )}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {getMetafieldValue(author.metadata?.name) || author.title}
        </h1>
        {author.metadata?.bio && (
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-4">
            {getMetafieldValue(author.metadata.bio)}
          </p>
        )}
        {author.metadata?.email && (
          <a
            href={`mailto:${getMetafieldValue(author.metadata.email)}`}
            className="inline-block text-indigo-600 hover:text-indigo-800 font-medium"
          >
            {getMetafieldValue(author.metadata.email)}
          </a>
        )}
      </div>

      {/* Author's Posts */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Posts by {getMetafieldValue(author.metadata?.name) || author.title}
        </h2>
        {posts.length === 0 ? (
          <p className="text-gray-600">No posts by this author yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-12">
        <Link href="/authors" className="text-indigo-600 hover:text-indigo-800 font-medium">
          ← Back to all authors
        </Link>
      </div>
    </div>
  )
}