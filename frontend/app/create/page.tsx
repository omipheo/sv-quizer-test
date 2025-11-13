'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { quizApi, Question } from '../services/api';

const questionSchema = z.object({
  type: z.enum(['boolean', 'input', 'checkbox']),
  question: z.string().min(1, 'Question is required'),
  options: z.array(z.string()).optional(),
  correctAnswers: z.array(z.string()).min(1, 'At least one correct answer is required'),
});

const formSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  questions: z.array(questionSchema).min(1, 'At least one question is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function CreateQuizPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      questions: [
        {
          type: 'boolean',
          question: '',
          options: [],
          correctAnswers: [],
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'questions',
  });

  const watchedQuestions = watch('questions');

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      // Process questions based on type
      const processedQuestions = data.questions.map((q) => {
        if (q.type === 'boolean') {
          return {
            type: q.type,
            question: q.question,
            options: [],
            correctAnswers: q.correctAnswers,
          };
        } else if (q.type === 'input') {
          return {
            type: q.type,
            question: q.question,
            options: [],
            correctAnswers: q.correctAnswers,
          };
        } else {
          // checkbox
          return {
            type: q.type,
            question: q.question,
            options: q.options || [],
            correctAnswers: q.correctAnswers,
          };
        }
      });

      await quizApi.createQuiz({
        title: data.title,
        questions: processedQuestions,
      });

      router.push('/quizzes');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create quiz');
    } finally {
      setIsSubmitting(false);
    }
  };

  const addQuestion = () => {
    append({
      type: 'boolean',
      question: '',
      options: [],
      correctAnswers: [],
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Create New Quiz</h1>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Quiz Title
          </label>
          <input
            {...register('title')}
            type="text"
            id="title"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter quiz title"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">Questions</h2>
            <button
              type="button"
              onClick={addQuestion}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Add Question
            </button>
          </div>

          {fields.map((field, index) => {
            const questionType = watchedQuestions[index]?.type || 'boolean';
            return (
              <div key={field.id} className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Question {index + 1}</h3>
                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Type
                    </label>
                    <select
                      {...register(`questions.${index}.type`)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      onChange={(e) => {
                        setValue(`questions.${index}.type`, e.target.value as 'boolean' | 'input' | 'checkbox');
                        // Reset correct answers and options when type changes
                        setValue(`questions.${index}.correctAnswers`, []);
                        if (e.target.value !== 'checkbox') {
                          setValue(`questions.${index}.options`, []);
                        }
                      }}
                    >
                      <option value="boolean">True/False</option>
                      <option value="input">Short Text Answer</option>
                      <option value="checkbox">Multiple Choice (Checkbox)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Text
                    </label>
                    <textarea
                      {...register(`questions.${index}.question`)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your question"
                    />
                    {errors.questions?.[index]?.question && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.questions[index]?.question?.message}
                      </p>
                    )}
                  </div>

                  {questionType === 'checkbox' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Options (one per line)
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Option 1&#10;Option 2&#10;Option 3"
                        defaultValue={watchedQuestions[index]?.options?.join('\n') || ''}
                        onChange={(e) => {
                          const options = e.target.value.split('\n').filter((o) => o.trim());
                          setValue(`questions.${index}.options`, options);
                          // Clear correct answers when options change
                          setValue(`questions.${index}.correctAnswers`, []);
                        }}
                      />
                    </div>
                  )}

                  {questionType === 'boolean' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Correct Answer
                      </label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            {...register(`questions.${index}.correctAnswers.0`)}
                            value="true"
                            className="mr-2"
                          />
                          True
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            {...register(`questions.${index}.correctAnswers.0`)}
                            value="false"
                            className="mr-2"
                          />
                          False
                        </label>
                      </div>
                    </div>
                  )}

                  {questionType === 'input' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Correct Answer
                      </label>
                      <input
                        type="text"
                        {...register(`questions.${index}.correctAnswers.0`)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter the correct answer"
                      />
                    </div>
                  )}

                  {questionType === 'checkbox' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Correct Answers (select all that apply)
                      </label>
                      <div className="space-y-2">
                        {watchedQuestions[index]?.options?.map((option: string, optIndex: number) => (
                          <label key={optIndex} className="flex items-center">
                            <input
                              type="checkbox"
                              value={optIndex.toString()}
                              {...register(`questions.${index}.correctAnswers`)}
                              className="mr-2"
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                      {watchedQuestions[index]?.options?.length === 0 && (
                        <p className="text-sm text-gray-500">Add options above first</p>
                      )}
                    </div>
                  )}

                  {errors.questions?.[index]?.correctAnswers && (
                    <p className="text-sm text-red-600">
                      {errors.questions[index]?.correctAnswers?.message}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating...' : 'Create Quiz'}
          </button>
        </div>
      </form>
    </div>
  );
}

