import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - TRADERSPOOL',
  description: 'Trading insights, market analysis, and AI-powered investment strategies from the TradersPool community.',
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0B0C10] via-[#1F2937] to-[#111827] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent mb-4">
              TradersPool Blog
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Stay updated with the latest trading insights, market analysis, and AI-powered strategies from our community of expert traders.
            </p>
          </div>

          {/* Coming Soon Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-8 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Coming Soon</h2>
              <p className="text-gray-300 mb-6">
                We're working on bringing you the most comprehensive trading blog with expert insights, market analysis, and educational content.
              </p>
            </div>

            {/* Features Preview */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="font-semibold text-blue-400 mb-2">Market Analysis</h3>
                <p className="text-sm text-gray-400">Daily insights on crypto, forex, and stock markets</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="font-semibold text-purple-400 mb-2">AI Strategies</h3>
                <p className="text-sm text-gray-400">Advanced AI-powered trading techniques and automation</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="font-semibold text-cyan-400 mb-2">Educational Content</h3>
                <p className="text-sm text-gray-400">Learn from expert traders and improve your skills</p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <p className="text-gray-400 mb-4">
                Be the first to know when we launch our blog!
              </p>
              <a
                href="/signup"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                Join Our Community
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
