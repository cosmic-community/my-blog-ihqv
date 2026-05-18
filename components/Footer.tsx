import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span>📝</span> My Blog
            </h3>
            <p className="text-sm text-gray-600">
              A modern blog featuring stories, insights, and ideas.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/posts" className="text-gray-600 hover:text-indigo-600 transition-colors">All Posts</Link></li>
              <li><Link href="/authors" className="text-gray-600 hover:text-indigo-600 transition-colors">Authors</Link></li>
              <li><Link href="/categories" className="text-gray-600 hover:text-indigo-600 transition-colors">Categories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Powered by</h4>
            <p className="text-sm text-gray-600">
              Built with Next.js and{' '}
              <a href="https://www.cosmicjs.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800">
                Cosmic
              </a>.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} My Blog. All rights reserved.
        </div>
      </div>
    </footer>
  )
}