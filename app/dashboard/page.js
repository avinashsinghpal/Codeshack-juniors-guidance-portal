'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { isAuthenticated, getUserData } from '../../lib/auth';
import { mockDoubts } from '../../lib/mockData';
import DoubtCard from '../../components/DoubtCard';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    setUser(getUserData());
  }, [router]);

  if (!mounted || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  const userDoubts = user.role === 'junior' 
    ? mockDoubts.filter(d => d.author.id === user.id)
    : user.role === 'mentor'
    ? mockDoubts.filter(d => d.answers.some(a => a.author.id === user.id))
    : mockDoubts;

  const recentDoubts = mockDoubts.slice(0, 3);

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-100">
            Welcome back, {user.name}!
          </h1>
          <p className="mt-2 text-gray-400">
            {user.role === 'junior' && "Here's your learning dashboard"}
            {user.role === 'mentor' && "Here's your mentorship dashboard"}
            {user.role === 'admin' && "Here's your admin dashboard"}
          </p>
        </div>

        {user.role === 'junior' && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">My Doubts</h3>
              <p className="text-3xl font-bold text-primary-400">{userDoubts.length}</p>
              <Link href="/ask" className="text-primary-400 hover:text-primary-300 text-sm mt-2 inline-block">
                Ask a new doubt →
              </Link>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">Total Answers</h3>
              <p className="text-3xl font-bold text-primary-400">
                {userDoubts.reduce((sum, d) => sum + (d.answers?.length || 0), 0)}
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">Quick Actions</h3>
              <div className="mt-4 space-y-2">
                <Link href="/ask" className="btn-primary w-full text-center block">
                  Ask a Doubt
                </Link>
                <Link href="/space" className="btn-secondary w-full text-center block">
                  Visit Safe Space
                </Link>
              </div>
            </div>
          </div>
        )}

        {user.role === 'mentor' && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">My Answers</h3>
              <p className="text-3xl font-bold text-primary-400">
                {mockDoubts.reduce((sum, d) => sum + d.answers.filter(a => a.author.id === user.id).length, 0)}
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">Total Upvotes</h3>
              <p className="text-3xl font-bold text-primary-400">
                {mockDoubts.reduce((sum, d) => 
                  sum + d.answers
                    .filter(a => a.author.id === user.id)
                    .reduce((s, a) => s + (a.upvotes || 0), 0), 0)}
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">Unanswered Doubts</h3>
              <p className="text-3xl font-bold text-primary-400">
                {mockDoubts.filter(d => d.answers.length === 0).length}
              </p>
              <Link href="/doubts" className="text-primary-400 hover:text-primary-300 text-sm mt-2 inline-block">
                Browse all doubts →
              </Link>
            </div>
          </div>
        )}

        {user.role === 'admin' && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">Total Doubts</h3>
              <p className="text-3xl font-bold text-primary-400">{mockDoubts.length}</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">Total Answers</h3>
              <p className="text-3xl font-bold text-primary-400">
                {mockDoubts.reduce((sum, d) => sum + (d.answers?.length || 0), 0)}
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">Unanswered</h3>
              <p className="text-3xl font-bold text-primary-400">
                {mockDoubts.filter(d => d.answers.length === 0).length}
              </p>
            </div>
          </div>
        )}

        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-100">Recent Doubts</h2>
          <Link href="/doubts" className="text-primary-400 hover:text-primary-300">
            View all →
          </Link>
        </div>

        <div className="grid gap-6">
          {recentDoubts.length > 0 ? (
            recentDoubts.map((doubt) => (
              <DoubtCard key={doubt.id} doubt={doubt} />
            ))
          ) : (
            <div className="card text-center py-12">
              <p className="text-gray-400 text-lg">No doubts yet</p>
              {user.role === 'junior' && (
                <Link href="/ask" className="btn-primary mt-4 inline-block">
                  Ask Your First Doubt
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

