import Link from 'next/link';

export default function DoubtCard({ doubt }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <Link href={`/doubts/${doubt.id}`}>
      <div className="card hover:shadow-xl hover:border-primary-500/50 transition-all cursor-pointer">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-100">{doubt.title}</h3>
          <span className="text-sm text-gray-400">{formatDate(doubt.createdAt)}</span>
        </div>
        
        <p className="text-gray-300 mb-4 line-clamp-2">{doubt.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {doubt.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary-500/20 text-primary-300 text-xs rounded-full border border-primary-500/30"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center text-sm text-gray-400">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            {doubt.answers?.length || 0} {doubt.answers?.length === 1 ? 'answer' : 'answers'}
          </div>
        </div>
      </div>
    </Link>
  );
}

