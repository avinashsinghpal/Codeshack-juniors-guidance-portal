'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, isJunior, getUserData } from '../../lib/auth';
import { addDoubt } from '../../lib/mockData';

const TAGS = ['DSA', 'Web', 'Beginner', 'Project', 'Career'];

export default function AskDoubtPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: [],
  });
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    if (!isJunior()) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleTagToggle = (tag) => {
    setFormData({
      ...formData,
      tags: formData.tags.includes(tag)
        ? formData.tags.filter(t => t !== tag)
        : [...formData.tags, tag],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const user = getUserData();
    const newDoubt = addDoubt({
      title: formData.title,
      description: formData.description,
      tags: formData.tags,
      author: {
        id: user.id,
        name: user.name,
        role: user.role,
      },
    });

    // Simulate API call delay
    setTimeout(() => {
      setLoading(false);
      router.push(`/doubts/${newDoubt.id}`);
    }, 500);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-100">Ask a Doubt</h1>
          <p className="mt-2 text-gray-400">
            Have a coding question? Ask it here and get guidance from our mentors!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
              Title *
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              className="input-field"
              placeholder="e.g., How do I start learning React?"
              value={formData.title}
              onChange={handleChange}
            />
            <p className="mt-1 text-sm text-gray-400">
              Be specific and clear about your question
            </p>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows="8"
              className="input-field"
              placeholder="Describe your doubt in detail. Include what you've tried, what you're stuck on, and any relevant context..."
              value={formData.description}
              onChange={handleChange}
            />
            <p className="mt-1 text-sm text-gray-400">
              The more details you provide, the better mentors can help you
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tags (Select relevant topics)
            </label>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagToggle(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    formData.tags.includes(tag)
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-gray-400">
              Select tags to help mentors find your question
            </p>
          </div>

          <div className="flex justify-end space-x-4 pt-4 border-t border-gray-700">
            <button
              type="button"
              onClick={() => router.back()}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !formData.title || !formData.description}
              className="btn-primary disabled:opacity-50"
            >
              {loading ? 'Posting...' : 'Post Doubt'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

