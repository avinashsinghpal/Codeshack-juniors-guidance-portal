'use client';

import { useState } from 'react';
import MentorBadge from './MentorBadge';
import { getUserData } from '../lib/auth';
import { upvoteAnswer } from '../lib/mockData';

export default function AnswerCard({ answer, doubtId, onReply }) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [upvotes, setUpvotes] = useState(answer.upvotes || 0);
  const [hasUpvoted, setHasUpvoted] = useState(false);
  const user = getUserData();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const handleUpvote = () => {
    if (!hasUpvoted) {
      const newUpvotes = upvoteAnswer(doubtId, answer.id);
      setUpvotes(newUpvotes);
      setHasUpvoted(true);
    }
  };

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (replyContent.trim()) {
      onReply(answer.id, replyContent);
      setReplyContent('');
      setShowReplyForm(false);
    }
  };

  return (
    <div className="card mb-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-gray-100">{answer.author.name}</span>
          {answer.author.role === 'mentor' && <MentorBadge />}
        </div>
        <span className="text-sm text-gray-400">{formatDate(answer.createdAt)}</span>
      </div>
      
      <div className="text-gray-300 whitespace-pre-line mb-4">
        {answer.content}
      </div>
      
      <div className="flex items-center space-x-4 pt-4 border-t border-gray-700">
        <button
          onClick={handleUpvote}
          disabled={hasUpvoted}
          className={`flex items-center space-x-1 px-3 py-1 rounded-lg transition-colors ${
            hasUpvoted
              ? 'bg-primary-500/30 text-primary-300 cursor-not-allowed border border-primary-500/50'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v3m7 2v7a2 2 0 01-2 2H9a2 2 0 01-2-2v-7" />
          </svg>
          <span>{upvotes}</span>
        </button>
        
        {user && (
          <button
            onClick={() => setShowReplyForm(!showReplyForm)}
            className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
          >
            Reply
          </button>
        )}
      </div>
      
      {showReplyForm && (
        <form onSubmit={handleReplySubmit} className="mt-4 pt-4 border-t border-gray-700">
          <textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="Write a reply..."
            className="input-field mb-2"
            rows="3"
          />
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => {
                setShowReplyForm(false);
                setReplyContent('');
              }}
              className="btn-secondary text-sm"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-sm">
              Post Reply
            </button>
          </div>
        </form>
      )}
      
      {answer.replies && answer.replies.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-700 space-y-3">
          <h4 className="text-sm font-semibold text-gray-300 mb-2">Replies:</h4>
          {answer.replies.map((reply) => (
            <div key={reply.id} className="pl-4 border-l-2 border-gray-700">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-sm text-gray-200">{reply.author.name}</span>
                <span className="text-xs text-gray-500">{formatDate(reply.createdAt)}</span>
              </div>
              <p className="text-sm text-gray-300">{reply.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

