'use client';

import { useEffect, useState } from 'react';
import { mockDoubts } from '../../lib/mockData';
import DoubtCard from '../../components/DoubtCard';

export default function DoubtsPage() {
  const [doubts, setDoubts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setDoubts(mockDoubts);
  }, []);

  const filteredDoubts = doubts.filter((doubt) => {
    const matchesSearch = doubt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doubt.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         doubt.tags.includes(filter) ||
                         (filter === 'unanswered' && doubt.answers.length === 0);
    return matchesSearch && matchesFilter;
  });

  const allTags = ['all', 'unanswered', ...new Set(doubts.flatMap(d => d.tags))];

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-100 mb-2">All Doubts</h1>
          <p className="text-gray-400">
            Browse through coding questions and find answers from experienced mentors
          </p>
        </div>

        <div className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Search doubts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field flex-1"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setFilter(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === tag
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-900 text-gray-300 hover:bg-gray-800 border border-gray-700'
                }`}
              >
                {tag.charAt(0).toUpperCase() + tag.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          {filteredDoubts.length > 0 ? (
            filteredDoubts.map((doubt) => (
              <DoubtCard key={doubt.id} doubt={doubt} />
            ))
          ) : (
            <div className="card text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-400 text-lg">No doubts found</p>
              <p className="text-gray-500 text-sm mt-2">
                {searchQuery ? 'Try adjusting your search' : 'Be the first to ask a question!'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

