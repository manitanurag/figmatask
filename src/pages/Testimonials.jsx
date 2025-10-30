import { useState } from 'react'

export default function Testimonials() {
  const [currentPage, setCurrentPage] = useState(0)

  const allTestimonials = [
    {
      name: 'Hellen Jummy',
      role: 'Team Lead',
      image: 'https://i.pravatar.cc/150?img=1',
      text: 'Non risus viverra enim, quis. Eget vitae arcu vivamus sit tellus, viverra turpis lorem. Varius a turpis urna id porttitor.'
    },
    {
      name: 'Hellena John',
      role: 'Co-founder',
      image: 'https://i.pravatar.cc/150?img=5',
      text: 'Aliquet ridiculus mi porta habitant vulputate rhoncus, mattis amet enim. Sit purus venenatis velit semper lectus sed ornare quam nulla. Lacus, ut congue sagittis vel nisi integer imperdiet a vitae.'
    },
    {
      name: 'David Oshodi',
      role: 'Manager',
      image: 'https://i.pravatar.cc/150?img=12',
      text: 'A eget sed posuere dui risus habitasse mauris. Venenatis aliquet id ultrices a lacus. Pretium vehicula pretium posuere justo sed lorem cursus.'
    }
  ]

  function handlePrev() {
    setCurrentPage(prev => prev > 0 ? prev - 1 : 0)
  }

  function handleNext() {
    setCurrentPage(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gray-200 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-blue-900 mb-4">
            Testimonials
          </h1>
          <p className="text-gray-600 text-lg">
            Sem malesuada sed lectus id nunc mattis est eget tincidunt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {allTestimonials.map((person, i) => (
            <div
              key={i}
              className={`rounded-3xl p-8 text-white ${
                i === 1 ? 'bg-blue-800 md:scale-105' : 'bg-slate-700'
              }`}
            >
              <p className="mb-8 leading-relaxed">
                {person.text}
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-14 h-14 rounded-full"
                />
                <div>
                  <p className="font-semibold">{person.name}</p>
                  <p className="text-sm text-gray-300">{person.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-8">
          <button
            onClick={handlePrev}
            className="flex items-center gap-2 text-blue-800 hover:text-blue-900"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium">Prev</span>
          </button>
          
          <button
            onClick={handleNext}
            className="flex items-center gap-2 text-blue-800 hover:text-blue-900"
          >
            <span className="font-medium">Next</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  )
}
