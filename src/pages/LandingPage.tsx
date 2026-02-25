import { Sparkles, ArrowRight, Zap, Palette, Microscope } from 'lucide-react';

interface LandingPageProps {
  onNavigate: () => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        <nav className="flex items-center justify-between px-6 py-6 md:px-12">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <span className="text-xl font-semibold text-white">Smart Mirror AI</span>
          </div>
          <button
            onClick={onNavigate}
            className="px-6 py-2 text-sm font-medium text-white border border-cyan-400/50 rounded-lg hover:bg-cyan-400/10 transition-colors"
          >
            Analyze
          </button>
        </nav>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 md:pt-32">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                See Your Face <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Through AI.</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                Advanced facial morphology and skin intelligence powered by machine learning.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={onNavigate}
                  className="group px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-400/30 transition-all transform hover:scale-105"
                >
                  Try Smart Mirror
                  <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 text-white font-semibold border border-gray-600 rounded-lg hover:border-cyan-400 hover:bg-cyan-400/5 transition-colors">
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-2xl opacity-20"></div>
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 space-y-6">
                <div className="bg-white/10 rounded-lg h-48 flex items-center justify-center border border-white/10">
                  <div className="text-center">
                    <Zap className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                    <p className="text-white font-medium">Live Analysis Preview</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 text-sm mb-1">Face Shape</p>
                    <p className="text-white font-semibold">Oval</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 text-sm mb-1">Skin Tone</p>
                    <p className="text-white font-semibold">Medium</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 text-sm mb-1">Undertone</p>
                    <p className="text-white font-semibold">Warm</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 text-sm mb-1">Skin Type</p>
                    <p className="text-white font-semibold">Combination</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 py-24 border-t border-white/10">
            <div className="group p-8 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all hover:bg-white/5">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-cyan-400/30 transition-all">
                <Microscope className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Facial Morphology Detection</h3>
              <p className="text-gray-400">Analyze facial structure with precision using advanced AI models.</p>
            </div>

            <div className="group p-8 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all hover:bg-white/5">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-cyan-400/30 transition-all">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Skin Tone & Undertone Analysis</h3>
              <p className="text-gray-400">Discover your unique skin characteristics with scientific accuracy.</p>
            </div>

            <div className="group p-8 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all hover:bg-white/5">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-cyan-400/30 transition-all">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Personalized Skin Type Insights</h3>
              <p className="text-gray-400">Get tailored recommendations based on your skin profile.</p>
            </div>
          </div>

          <div className="text-center py-16 border-t border-white/10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Experience Intelligent Beauty Analysis
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Upload your photo and let our AI uncover your unique facial and skin characteristics.
            </p>
            <button
              onClick={onNavigate}
              className="px-10 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-400/30 transition-all transform hover:scale-105 inline-flex items-center gap-2"
            >
              Start Analysis
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
