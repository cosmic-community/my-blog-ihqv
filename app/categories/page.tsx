import Link from 'next/link'
import { getAllCategories, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Categories - My Blog',
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Categories</h1>
        <p className="text-lg text-gray-600">Browse posts by category.</p>
      </div>

      {categories.length === 0 ? (
        <p className="text-gray-600">No categories available yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group bg-gradient-to-br from-indigo-50 to-purple-50 border border-gray-200 rounded-2xl p-8 hover:shadow-lg hover:border-indigo-300 transition-all"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {getMetafieldValue(category.metadata?.name) || category.title}
              </h2>
              {category.metadata?.description && (
                <p className="text-gray-600">
                  {getMetafieldValue(category.metadata.description)}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}