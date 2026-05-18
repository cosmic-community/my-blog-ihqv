// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategoryBySlug, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) notFound()

  const posts = await getPostsByCategory(category.id)

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Category Header */}
      <div className="mb-12 pb-8 border-b border-gray-200">
        <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Category</span>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
          {getMetafieldValue(category.metadata?.name) || category.title}
        </h1>
        {category.metadata?.description && (
          <p className="text-lg text-gray-600 max-w-3xl">
            {getMetafieldValue(category.metadata.description)}
          </p>
        )}
      </div>

      {/* Posts */}
      {posts.length === 0 ? (
        <p className="text-gray-600">No posts in this category yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <div className="mt-12">
        <Link href="/categories" className="text-indigo-600 hover:text-indigo-800 font-medium">
          ← Back to all categories
        </Link>
      </div>
    </div>
  )
}