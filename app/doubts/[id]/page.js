'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { isAuthenticated, getUserData, isMentor } from '../../../lib/auth';
import { getDoubtById, addAnswer, addReply, upvoteAnswer } from '../../../lib/mockData';
import AnswerCard from '../../../components/AnswerCard';
import MentorBadge from '../../../components/MentorBadge';

export default function DoubtDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [doubt, setDoubt] = useState(null);
  const [answerContent, setAnswerContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    setUser(getUserData());
    
    const foundDoubt = getDoubtById(params.id);
    if (!foundDoubt) {
      router.push('/doubts');
      return;
    }
    setDoubt(foundDoubt);
  }, [params.id, router]);

  const handleAnswerSubmit = async (e) => {
    e.preventDefault();
    if (!answerContent.trim() || !isMentor()) return;

    setLoading(true);
    const newAnswer = addAnswer(params.id, {
      content: answerContent,
      author: {
        id: user.id,
        name: user.name,
        role: user.role,
      },
    });

    // Update local state
    setDoubt({
      ...doubt,
      answers: [...doubt.answers, newAnswer],
    });
    setAnswerContent('');
    setLoading(false);
  };

  const handleReply = (answerId, replyContent) => {
    const newReply = addReply(params.id, answerId, {
      content: replyContent,
      author: {
        id: user.id,
        name: user.name,
        role: user.role,
      },
    });

    // Update local state
    const updatedAnswers = doubt.answers.map(answer => {
      if (answer.id === answerId) {
        return {
          ...answer,
          replies: [...answer.replies, newReply],
        };
      }
      return answer;
    });

    setDoubt({
      ...doubt,
      answers: updatedAnswers,
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!mounted || !doubt) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back()}
          className="text-primary-400 hover:text-primary-300 mb-4 flex items-center"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to doubts
        </button>

        <div className="card mb-6">
          <div className="flex items-start justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-100">{doubt.title}</h1>
            <span className="text-sm text-gray-400">{formatDate(doubt.createdAt)}</span>
          </div>

          <div className="flex items-center mb-4">
            <span className="text-gray-200 font-medium">{doubt.author.name}</span>
            {doubt.author.role === 'junior' && (
              <span className="ml-2 text-sm text-gray-400">(Junior)</span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {doubt.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary-500/20 text-primary-300 text-sm rounded-full border border-primary-500/30"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="text-gray-300 whitespace-pre-line">
            {doubt.description}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-100 mb-4">
            Answers ({doubt.answers.length})
          </h2>

          {doubt.answers.length > 0 ? (
            <div className="space-y-4">
              {doubt.answers.map((answer) => (
                <AnswerCard
                  key={answer.id}
                  answer={answer}
                  doubtId={params.id}
                  onReply={handleReply}
                />
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-gray-400 text-lg">No answers yet</p>
              <p className="text-gray-500 text-sm mt-2">
                Be the first mentor to help!
              </p>
            </div>
          )}
        </div>

        {isMentor() && (
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 text-gray-100">Provide Guidance</h3>
            <form onSubmit={handleAnswerSubmit}>
              <textarea
                value={answerContent}
                onChange={(e) => setAnswerContent(e.target.value)}
                placeholder="Write a detailed, step-by-step answer to help guide the junior..."
                className="input-field mb-4"
                rows="8"
                required
              />
              <p className="text-sm text-gray-400 mb-4">
                💡 Tip: Provide structured guidance with clear steps. Focus on teaching, not just answering!
              </p>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading || !answerContent.trim()}
                  className="btn-primary disabled:opacity-50"
                >
                  {loading ? 'Posting...' : 'Post Answer'}
                </button>
              </div>
            </form>
          </div>
        )}

        {!isMentor() && doubt.answers.length === 0 && (
          <div className="card bg-primary-500/10 border border-primary-500/30">
            <p className="text-primary-300">
              👋 Waiting for a mentor to provide guidance. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

