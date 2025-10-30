export default function Pricing() {
  const basicIcon = (
    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-900 to-purple-400 flex items-center justify-center">
      <div className="w-8 h-8 rounded-lg bg-white/30"></div>
    </div>
  )

  const proIcon = (
    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center">
      <div className="flex gap-1">
        <div className="w-3 h-8 rounded bg-blue-900"></div>
        <div className="w-3 h-8 rounded bg-purple-400"></div>
      </div>
    </div>
  )

  const enterpriseIcon = (
    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-200 to-purple-300 flex items-center justify-center">
      <svg className="w-8 h-8 text-blue-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Basic Plan */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            {basicIcon}
            
            <div className="mt-4 mb-6">
              <p className="text-sm text-gray-600">For individuals</p>
              <h3 className="text-3xl font-bold text-blue-900">Basic</h3>
            </div>

            <p className="text-sm text-gray-600 mb-8">
              Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.
            </p>

            <div className="mb-8">
              <span className="text-5xl font-bold text-blue-900">$99</span>
              <span className="text-gray-600 ml-2">/monthly</span>
            </div>

            <div className="mb-8">
              <h4 className="font-bold text-blue-900 mb-4">What's included</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-900">All analytics features</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-900">Up to 250,000 tracked visits</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-900">Normal support</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-900">Up to 3 team members</span>
                </li>
              </ul>
            </div>

            <button className="w-full bg-blue-800 text-white py-4 rounded-full font-semibold hover:bg-blue-900">
              Get started
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-blue-800 rounded-3xl p-8 shadow-lg md:scale-105 relative">
            <div className="absolute -top-3 right-8">
              <span className="bg-blue-700 text-white text-sm px-4 py-1 rounded-full">Popular</span>
            </div>

            {proIcon}
            
            <div className="mt-4 mb-6">
              <p className="text-sm text-gray-200">For startups</p>
              <h3 className="text-3xl font-bold text-white">Pro</h3>
            </div>

            <p className="text-sm text-gray-200 mb-8">
              Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.
            </p>

            <div className="mb-8">
              <span className="text-5xl font-bold text-white">$199</span>
              <span className="text-gray-200 ml-2">/monthly</span>
            </div>

            <div className="mb-8">
              <h4 className="font-bold text-white mb-4">What's included</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white">All analytics features</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white">Up to 1,000,000 tracked visits</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white">Premium support</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white">Up to 10 team members</span>
                </li>
              </ul>
            </div>

            <button className="w-full bg-white text-blue-800 py-4 rounded-full font-semibold hover:bg-gray-100">
              Get started
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            {enterpriseIcon}
            
            <div className="mt-4 mb-6">
              <p className="text-sm text-gray-600">For big companies</p>
              <h3 className="text-3xl font-bold text-blue-900">Enterprise</h3>
            </div>

            <p className="text-sm text-gray-600 mb-8">
              Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.
            </p>

            <div className="mb-8">
              <span className="text-5xl font-bold text-blue-900">$399</span>
              <span className="text-gray-600 ml-2">/monthly</span>
            </div>

            <div className="mb-8">
              <h4 className="font-bold text-blue-900 mb-4">What's included</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-900">All analytics features</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-900">Up to 5,000,000 tracked visits</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-900">Dedicated support</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-900">Up to 50 team members</span>
                </li>
              </ul>
            </div>

            <button className="w-full bg-blue-800 text-white py-4 rounded-full font-semibold hover:bg-blue-900">
              Get started
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
