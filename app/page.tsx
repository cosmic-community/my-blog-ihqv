import Link from 'next/link'
import { getAllPosts, getAllCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
  ])

  const featuredPost = posts[0]
  const otherPosts = posts.slice(1)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Welcome to <span className="text-indigo-600">My Blog</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Discover stories, insights, and ideas from our community of writers.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.slice(0, 5).map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-indigo-600 hover:text-indigo-600 transition-colors shadow-sm"
                >
                  {getMetafieldValue(category.metadata?.name) || category.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Post</h2>
          <Link href={`/posts/${featuredPost.slug}`} className="group block">
            <article className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
              {featuredPost.metadata?.featured_image && (
                <div className="aspect-video md:aspect-auto md:h-full overflow-hidden">
                  <img
                    src={`${featuredPost.metadata.featured_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-8">
                {featuredPost.metadata?.categories && featuredPost.metadata.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredPost.metadata.categories.slice(0, 2).map((cat) => (
                      <span key={cat.id} className="text-xs font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                        {getMetafieldValue(cat.metadata?.name) || cat.title}
                      </span>
                    ))}
                  </div>
                )}
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                  {featuredPost.title}
                </h3>
                {featuredPost.metadata?.author && (
                  <div className="flex items-center gap-3">
                    {featuredPost.metadata.author.metadata?.profile_picture && (
                      <img
                        src={`${featuredPost.metadata.author.metadata.profile_picture.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                        alt={featuredPost.metadata.author.title}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {getMetafieldValue(featuredPost.metadata.author.metadata?.name) || featuredPost.metadata.author.title}
                      </p>
                      {featuredPost.metadata?.publication_date && (
                        <p className="text-xs text-gray-500">
                          {new Date(featuredPost.metadata.publication_date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          </Link>
        </section>
      )}

      {/* All Posts */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Latest Posts</h2>
        {otherPosts.length === 0 ? (
          <p className="text-gray-600">No posts available yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}