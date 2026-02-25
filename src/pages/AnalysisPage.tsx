import { useState } from 'react';
import { Upload, Loader2, Sparkles, ChevronLeft } from 'lucide-react';

interface AnalysisResult {
  face_shape: string;
  skin_tone: string;
  undertone: string;
  skin_type: string;
}

interface AnalysisPageProps {
  onNavigate: () => void;
}

export function AnalysisPage({ onNavigate }: AnalysisPageProps) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedImage);

      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed. Please try again.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during analysis');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10">
        <nav className="flex items-center justify-between px-6 py-6 md:px-12 border-b border-white/10">
          <button
            onClick={onNavigate}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <span className="text-xl font-semibold text-white">Smart Mirror AI</span>
          </div>
          <div className="w-20"></div>
        </nav>

        <div className="max-w-2xl mx-auto px-6 md:px-12 py-12 md:py-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Smart Mirror AI</h1>
            <p className="text-gray-400">Upload your photo for AI analysis</p>
          </div>

          <div className="relative mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-3xl blur-xl opacity-15"></div>
            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12 space-y-8">
              <label className="block w-full cursor-pointer">
                <div className="relative flex flex-col items-center justify-center">
                  {previewUrl ? (
                    <div className="relative w-64 h-64 rounded-2xl overflow-hidden group">
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <p className="text-white font-medium">Click to change</p>
                      </div>
                    </div>
                  ) : (
                    <div className="group relative w-64 h-64 rounded-2xl border-2 border-dashed border-white/30 hover:border-cyan-400/50 transition-all flex flex-col items-center justify-center bg-white/5 hover:bg-white/10">
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 blur-2xl -z-10"></div>
                      <Upload className="w-16 h-16 text-gray-400 group-hover:text-cyan-400 transition-colors mb-4" />
                      <p className="text-white font-medium text-center">Upload your photo</p>
                      <p className="text-gray-400 text-sm mt-1">Click or drag and drop</p>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </label>

              <button
                onClick={handleAnalyze}
                disabled={!selectedImage || isAnalyzing}
                className="w-full py-4 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 disabled:from-gray-600 disabled:to-gray-700 text-slate-950 font-semibold rounded-lg transition-all transform hover:scale-105 disabled:scale-100 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-cyan-400/30"
              >
                {isAnalyzing ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </span>
                ) : (
                  'Analyze'
                )}
              </button>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg animate-fadeIn">
                  <p className="text-red-400 text-center text-sm">{error}</p>
                </div>
              )}
            </div>
          </div>

          {result && (
            <div className="animate-fadeIn">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">Analysis Results</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="group relative bg-white/5 hover:bg-white/10 border border-white/20 hover:border-cyan-400/50 rounded-2xl p-6 transition-all cursor-default">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <div className="relative">
                    <p className="text-gray-400 text-sm font-medium mb-2">Face Shape</p>
                    <p className="text-2xl font-semibold text-white">{result.face_shape}</p>
                  </div>
                </div>

                <div className="group relative bg-white/5 hover:bg-white/10 border border-white/20 hover:border-cyan-400/50 rounded-2xl p-6 transition-all cursor-default">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <div className="relative">
                    <p className="text-gray-400 text-sm font-medium mb-2">Skin Tone</p>
                    <p className="text-2xl font-semibold text-white">{result.skin_tone}</p>
                  </div>
                </div>

                <div className="group relative bg-white/5 hover:bg-white/10 border border-white/20 hover:border-cyan-400/50 rounded-2xl p-6 transition-all cursor-default">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <div className="relative">
                    <p className="text-gray-400 text-sm font-medium mb-2">Undertone</p>
                    <p className="text-2xl font-semibold text-white">{result.undertone}</p>
                  </div>
                </div>

                <div className="group relative bg-white/5 hover:bg-white/10 border border-white/20 hover:border-cyan-400/50 rounded-2xl p-6 transition-all cursor-default">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <div className="relative">
                    <p className="text-gray-400 text-sm font-medium mb-2">Skin Type</p>
                    <p className="text-2xl font-semibold text-white">{result.skin_type}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
