import Link from 'next/link'

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Welcome to Quiz Builder
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Create custom quizzes with multiple question types
      </p>
      <div className="flex justify-center space-x-4">
        <Link
          href="/create"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Create a Quiz
        </Link>
        <Link
          href="/quizzes"
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
        >
          View All Quizzes
        </Link>
      </div>
    </div>
  )
}

