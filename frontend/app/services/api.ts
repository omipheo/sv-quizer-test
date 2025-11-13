const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface Question {
  id?: string;
  type: 'boolean' | 'input' | 'checkbox';
  question: string;
  options?: string[];
  correctAnswers: string[];
}

export interface Quiz {
  id: string;
  title: string;
  createdAt?: string;
  updatedAt?: string;
  questions: Question[];
}

export interface QuizListItem {
  id: string;
  title: string;
  questionCount: number;
  createdAt: string;
}

export const quizApi = {
  async createQuiz(quiz: { title: string; questions: Omit<Question, 'id'>[] }): Promise<Quiz> {
    const response = await fetch(`${API_URL}/quizzes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(quiz),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create quiz');
    }

    return response.json();
  },

  async getAllQuizzes(): Promise<QuizListItem[]> {
    const response = await fetch(`${API_URL}/quizzes`);

    if (!response.ok) {
      throw new Error('Failed to fetch quizzes');
    }

    return response.json();
  },

  async getQuizById(id: string): Promise<Quiz> {
    const response = await fetch(`${API_URL}/quizzes/${id}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Quiz not found');
      }
      throw new Error('Failed to fetch quiz');
    }

    return response.json();
  },

  async deleteQuiz(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/quizzes/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete quiz');
    }
  },
};

