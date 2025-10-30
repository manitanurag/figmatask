export default function WaitingList() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-300 to-orange-400 relative overflow-hidden flex items-center justify-center py-16 px-4">
      
      {/* B letter top left */}
      <div className="absolute top-8 left-8 text-6xl font-bold text-orange-200 opacity-40">
        B
      </div>

      {/* Floating user avatars */}
      <img src="https://i.pravatar.cc/80?img=1" alt="" className="absolute top-[15%] left-[8%] w-16 h-16 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=5" alt="" className="absolute top-[25%] left-[20%] w-20 h-20 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=8" alt="" className="absolute top-[45%] left-[10%] w-14 h-14 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=12" alt="" className="absolute bottom-[20%] left-[5%] w-12 h-12 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=13" alt="" className="absolute top-[20%] right-[30%] w-16 h-16 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=9" alt="" className="absolute top-[15%] right-[15%] w-20 h-20 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=7" alt="" className="absolute top-[35%] right-[25%] w-14 h-14 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=3" alt="" className="absolute top-[55%] right-[8%] w-12 h-12 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=14" alt="" className="absolute bottom-[30%] right-[12%] w-16 h-16 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=15" alt="" className="absolute bottom-[15%] right-[35%] w-20 h-20 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=16" alt="" className="absolute bottom-[40%] right-[5%] w-14 h-14 rounded-full border-4 border-orange-200 shadow-lg" />
      <img src="https://i.pravatar.cc/80?img=11" alt="" className="absolute top-[8%] left-[35%] w-12 h-12 rounded-full border-4 border-orange-200 shadow-lg" />

      {/* Floating icons */}
      <div className="absolute top-[18%] left-[15%]">
        <svg className="w-8 h-8 text-orange-200 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>
      
      <div className="absolute top-[35%] left-[25%]">
        <svg className="w-8 h-8 text-orange-200 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>

      <div className="absolute top-[12%] right-[40%]">
        <svg className="w-8 h-8 text-orange-200 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      </div>

      <div className="absolute top-[25%] right-[20%]">
        <svg className="w-8 h-8 text-orange-200 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        </svg>
      </div>

      <div className="absolute top-[40%] right-[18%]">
        <svg className="w-8 h-8 text-orange-200 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      </div>

      <div className="absolute bottom-[35%] left-[18%]">
        <svg className="w-8 h-8 text-orange-200 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>

      <div className="absolute top-[60%] left-[8%]">
        <svg className="w-8 h-8 text-orange-200 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      </div>

      <div className="absolute bottom-[25%] right-[28%]">
        <svg className="w-8 h-8 text-orange-200 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>

      {/* Center content */}
      <div className="relative z-10 text-center max-w-2xl">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Join the Waiting List
        </h1>
        
        <p className="text-xl text-gray-800 mb-4">
          Malesuada ut aliquam at ac est nisi, interdum etiam dignissim.
        </p>
        
        <p className="text-lg text-gray-800 mb-12">
          Risus elit et fringilla habitant ut facilisi.
        </p>

        <button className="bg-orange-600 hover:bg-orange-700 text-white text-xl font-bold px-12 py-4 rounded-lg shadow-xl transition-colors">
          Sign Up Now
        </button>
      </div>
    </div>
  )
}
