import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  
  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold text-gray-900">FigmaApp</span>
            </Link>
          </div>
          
          <div className="flex space-x-8">
            <Link
              to="/pricing"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/pricing') || isActive('/')
                  ? 'text-brand bg-brand-50'
                  : 'text-gray-700 hover:text-brand hover:bg-gray-100'
              }`}
            >
              Pricing
            </Link>
            <Link
              to="/testimonials"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/testimonials')
                  ? 'text-brand bg-brand-50'
                  : 'text-gray-700 hover:text-brand hover:bg-gray-100'
              }`}
            >
              Testimonials
            </Link>
            <Link
              to="/waiting-list"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/waiting-list')
                  ? 'text-brand bg-brand-50'
                  : 'text-gray-700 hover:text-brand hover:bg-gray-100'
              }`}
            >
              Waiting List
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
