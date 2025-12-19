// Mock data for the platform

export const mockDoubts = [
  {
    id: '1',
    title: 'How do I start learning React?',
    description: 'I am a complete beginner to web development and want to learn React. Can someone guide me on where to start and what resources to use?',
    tags: ['Web', 'Beginner'],
    author: { id: '1', name: 'John Junior', role: 'junior' },
    createdAt: '2024-01-15T10:30:00Z',
    answers: [
      {
        id: 'a1',
        content: 'Great question! Here\'s a step-by-step guide:\n\n1. Start with JavaScript fundamentals\n2. Learn ES6+ features\n3. Understand the concept of components\n4. Build small projects\n5. Practice with React hooks\n\nI recommend starting with the official React documentation and building a todo app as your first project.',
        author: { id: '2', name: 'Sarah Mentor', role: 'mentor' },
        createdAt: '2024-01-15T11:00:00Z',
        upvotes: 5,
        replies: [
          {
            id: 'r1',
            content: 'Thank you so much! This is really helpful.',
            author: { id: '1', name: 'John Junior', role: 'junior' },
            createdAt: '2024-01-15T11:30:00Z',
          }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'What is the difference between let, const, and var?',
    description: 'I keep seeing these three ways to declare variables in JavaScript. Can someone explain when to use each?',
    tags: ['DSA', 'Beginner'],
    author: { id: '3', name: 'Mike Junior', role: 'junior' },
    createdAt: '2024-01-14T14:20:00Z',
    answers: [
      {
        id: 'a2',
        content: 'Excellent question! Let me break it down:\n\n**var**: Function-scoped, can be redeclared\n**let**: Block-scoped, cannot be redeclared, can be reassigned\n**const**: Block-scoped, cannot be redeclared or reassigned\n\nBest practice: Use `const` by default, `let` when you need to reassign, and avoid `var`.',
        author: { id: '2', name: 'Sarah Mentor', role: 'mentor' },
        createdAt: '2024-01-14T15:00:00Z',
        upvotes: 8,
        replies: []
      }
    ]
  },
  {
    id: '3',
    title: 'How to prepare for coding interviews?',
    description: 'I have my first coding interview next month. What should I focus on?',
    tags: ['Career', 'DSA'],
    author: { id: '4', name: 'Emma Junior', role: 'junior' },
    createdAt: '2024-01-13T09:15:00Z',
    answers: [
      {
        id: 'a3',
        content: 'Here\'s a structured approach:\n\n1. **Data Structures**: Arrays, Linked Lists, Stacks, Queues, Trees, Graphs\n2. **Algorithms**: Sorting, Searching, Dynamic Programming\n3. **Practice**: LeetCode, HackerRank (start with easy problems)\n4. **Mock Interviews**: Practice explaining your thought process\n5. **System Design Basics**: For senior roles\n\nFocus on understanding concepts, not just memorizing solutions!',
        author: { id: '5', name: 'Alex Mentor', role: 'mentor' },
        createdAt: '2024-01-13T10:00:00Z',
        upvotes: 12,
        replies: []
      }
    ]
  },
  {
    id: '4',
    title: 'Best way to structure a React project?',
    description: 'I\'m working on my first React project and confused about folder structure. Any best practices?',
    tags: ['Web', 'Project'],
    author: { id: '1', name: 'John Junior', role: 'junior' },
    createdAt: '2024-01-12T16:45:00Z',
    answers: []
  }
];

export const mockSpacePosts = [
  {
    id: 'sp1',
    content: 'Just finished my first React component! Feeling proud 🎉',
    author: { id: '1', name: 'John Junior', role: 'junior' },
    createdAt: '2024-01-15T12:00:00Z',
  },
  {
    id: 'sp2',
    content: 'Anyone else struggling with async/await? I keep getting confused.',
    author: { id: '3', name: 'Mike Junior', role: 'junior' },
    createdAt: '2024-01-15T11:30:00Z',
  },
  {
    id: 'sp3',
    content: 'Finally understood closures! Took me a week but worth it 💪',
    author: { id: '4', name: 'Emma Junior', role: 'junior' },
    createdAt: '2024-01-14T18:20:00Z',
  },
];

export const getDoubtById = (id) => {
  return mockDoubts.find(doubt => doubt.id === id);
};

export const addDoubt = (doubt) => {
  const newDoubt = {
    ...doubt,
    id: `doubt_${Date.now()}`,
    createdAt: new Date().toISOString(),
    answers: [],
  };
  mockDoubts.unshift(newDoubt);
  return newDoubt;
};

export const addAnswer = (doubtId, answer) => {
  const doubt = getDoubtById(doubtId);
  if (doubt) {
    const newAnswer = {
      ...answer,
      id: `answer_${Date.now()}`,
      createdAt: new Date().toISOString(),
      upvotes: 0,
      replies: [],
    };
    doubt.answers.push(newAnswer);
    return newAnswer;
  }
  return null;
};

export const addReply = (doubtId, answerId, reply) => {
  const doubt = getDoubtById(doubtId);
  if (doubt) {
    const answer = doubt.answers.find(a => a.id === answerId);
    if (answer) {
      const newReply = {
        ...reply,
        id: `reply_${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      answer.replies.push(newReply);
      return newReply;
    }
  }
  return null;
};

export const upvoteAnswer = (doubtId, answerId) => {
  const doubt = getDoubtById(doubtId);
  if (doubt) {
    const answer = doubt.answers.find(a => a.id === answerId);
    if (answer) {
      answer.upvotes = (answer.upvotes || 0) + 1;
      return answer.upvotes;
    }
  }
  return null;
};

