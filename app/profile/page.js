'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUserData } from '../../lib/auth';
import { mockDoubts } from '../../lib/mockData';
import MentorBadge from '../../components/MentorBadge';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [userStats, setUserStats] = useState({
    doubts: 0,
    answers: 0,
    upvotes: 0,
  });

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    const userData = getUserData();
    setUser(userData);

    if (userData) {
      if (userData.role === 'junior') {
        const doubts = mockDoubts.filter(d => d.author.id === userData.id);
        const totalAnswers = doubts.reduce((sum, d) => sum + (d.answers?.length || 0), 0);
        setUserStats({
          doubts: doubts.length,
          answers: totalAnswers,
          upvotes: 0,
        });
      } else if (userData.role === 'mentor') {
        const answers = mockDoubts.reduce((acc, d) => {
          return acc.concat(d.answers.filter(a => a.author.id === userData.id));
        }, []);
        const totalUpvotes = answers.reduce((sum, a) => sum + (a.upvotes || 0), 0);
        setUserStats({
          doubts: 0,
          answers: answers.length,
          upvotes: totalUpvotes,
        });
      }
    }
  }, [router]);

  if (!mounted || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card mb-6">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-20 h-20 bg-primary-500/20 rounded-full flex items-center justify-center border border-primary-500/30">
              <span className="text-primary-300 text-3xl font-bold">
                {user.name.charAt(0)}
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold text-gray-100">{user.name}</h1>
                {user.role === 'mentor' && <MentorBadge />}
              </div>
              <p className="text-gray-400 mt-1">{user.email}</p>
              <p className="text-sm text-gray-500 mt-1 capitalize">{user.role}</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {user.role === 'junior' && (
            <>
              <div className="card text-center">
                <p className="text-3xl font-bold text-primary-400">{userStats.doubts}</p>
                <p className="text-gray-400 mt-2">Doubts Asked</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-primary-400">{userStats.answers}</p>
                <p className="text-gray-400 mt-2">Answers Received</p>
              </div>
            </>
          )}
          
          {user.role === 'mentor' && (
            <>
              <div className="card text-center">
                <p className="text-3xl font-bold text-primary-400">{userStats.answers}</p>
                <p className="text-gray-400 mt-2">Answers Given</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-primary-400">{userStats.upvotes}</p>
                <p className="text-gray-400 mt-2">Total Upvotes</p>
              </div>
            </>
          )}

          {user.role === 'admin' && (
            <>
              <div className="card text-center">
                <p className="text-3xl font-bold text-primary-400">{mockDoubts.length}</p>
                <p className="text-gray-400 mt-2">Total Doubts</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-primary-400">
                  {mockDoubts.reduce((sum, d) => sum + (d.answers?.length || 0), 0)}
                </p>
                <p className="text-gray-400 mt-2">Total Answers</p>
              </div>
            </>
          )}
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4 text-gray-100">Account Information</h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-300">Name</label>
              <p className="text-gray-100">{user.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300">Email</label>
              <p className="text-gray-100">{user.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300">Role</label>
              <p className="text-gray-100 capitalize">{user.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

