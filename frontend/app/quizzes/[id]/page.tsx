'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { quizApi, Quiz } from '../../services/api';

export default function QuizDetailPage() {
  const router = useRouter();
  const params = useParams();
  const quizId = params.id as string;

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (quizId) {
      fetchQuiz();
    }
  }, [quizId]);

  const fetchQuiz = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await quizApi.getQuizById(quizId);
      setQuiz(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch quiz');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading quiz...</p>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error || 'Quiz not found'}</p>
        <Link
          href="/quizzes"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-block"
        >
          Back to Quizzes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href="/quizzes"
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to All Quizzes
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mt-2">{quiz.title}</h1>
        <p className="text-gray-600 mt-2">
          {quiz.questions.length} {quiz.questions.length === 1 ? 'question' : 'questions'}
        </p>
      </div>

      <div className="space-y-6">
        {quiz.questions.map((question, index) => (
          <div
            key={question.id || index}
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-6"
          >
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  Question {index + 1}
                </h3>
                <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                  {question.type.charAt(0).toUpperCase() + question.type.slice(1)}
                </span>
              </div>
              <p className="text-gray-700 text-lg">{question.question}</p>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              {question.type === 'boolean' && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Correct Answer:</p>
                  <p className="text-gray-900">
                    {question.correctAnswers[0] === 'true' ? 'True' : 'False'}
                  </p>
                </div>
              )}

              {question.type === 'input' && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Correct Answer:</p>
                  <p className="text-gray-900">{question.correctAnswers[0]}</p>
                </div>
              )}

              {question.type === 'checkbox' && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Options:</p>
                  <ul className="list-disc list-inside space-y-1 mb-4">
                    {question.options?.map((option, optIndex) => (
                      <li key={optIndex} className="text-gray-700">
                        {option}
                        {question.correctAnswers.includes(optIndex.toString()) && (
                          <span className="ml-2 text-green-600 font-medium">✓ Correct</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-gray-600">
                    {question.correctAnswers.length} correct{' '}
                    {question.correctAnswers.length === 1 ? 'answer' : 'answers'}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

