import Link from 'next/link'
import { getAllAuthors, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Authors - My Blog',
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Authors</h1>
        <p className="text-lg text-gray-600">Meet the writers behind the stories.</p>
      </div>

      {authors.length === 0 ? (
        <p className="text-gray-600">No authors available yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author) => (
            <Link
              key={author.id}
              href={`/authors/${author.slug}`}
              className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg hover:border-indigo-200 transition-all text-center"
            >
              {author.metadata?.profile_picture ? (
                <img
                  src={`${author.metadata.profile_picture.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                  alt={author.title}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {author.title.charAt(0)}
                </div>
              )}
              <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </h2>
              {author.metadata?.bio && (
                <p className="text-sm text-gray-600 line-clamp-3">
                  {getMetafieldValue(author.metadata.bio)}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}