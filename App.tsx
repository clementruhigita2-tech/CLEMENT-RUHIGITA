
import React, { useState, useRef } from 'react';
import { AppState, SongData } from './types';
import { generateSongLyricsAndMetadata, generateFlyerImage, generateAudioSpeech } from './services/geminiService';
import AudioPreview from './components/AudioPreview';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [genre, setGenre] = useState('Pop');
  const [selectedVoice, setSelectedVoice] = useState('Kore');
  const [status, setStatus] = useState<AppState>(AppState.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  
  const [songData, setSongData] = useState<SongData | null>(null);
  const [flyerUrl, setFlyerUrl] = useState<string | null>(null);
  const [audioBuffer, setAudioBuffer] = useState<Uint8Array | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const genres = ['Pop', 'Rock', 'Electronic', 'Jazz', 'Hip-Hop', 'Acoustic', 'Synthwave'];
  
  const voices = [
    { id: 'Kore', label: 'Female', tone: 'Happy/Bright', icon: 'fa-face-smile' },
    { id: 'Puck', label: 'Female', tone: 'Energetic/Youthful', icon: 'fa-bolt' },
    { id: 'Zephyr', label: 'Female', tone: 'Smooth/Calm', icon: 'fa-wind' },
    { id: 'Charon', label: 'Male', tone: 'Deep/Sad', icon: 'fa-cloud-showers-heavy' },
    { id: 'Fenrir', label: 'Male', tone: 'Intense/Powerful', icon: 'fa-fire-flame-curved' }
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;

    setStatus(AppState.GENERATING_LYRICS);
    setError(null);
    setSongData(null);
    setFlyerUrl(null);
    setAudioBuffer(null);

    try {
      // 1. Generate Lyrics & Meta
      const data = await generateSongLyricsAndMetadata(topic, genre);
      setSongData(data);
      
      // 2. Image Step
      setStatus(AppState.GENERATING_IMAGE);
      if (userImage) {
        // Use user-provided image
        setFlyerUrl(userImage);
      } else {
        // Generate Image
        const img = await generateFlyerImage(data.imagePrompt);
        if (img) setFlyerUrl(img);
      }

      // 3. Generate Audio with selected voice and tone
      setStatus(AppState.GENERATING_AUDIO);
      const voiceConfig = voices.find(v => v.id === selectedVoice);
      const audio = await generateAudioSpeech(data.lyrics, selectedVoice, voiceConfig?.tone);
      if (audio) setAudioBuffer(audio);

      setStatus(AppState.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setStatus(AppState.ERROR);
    }
  };

  const isProcessing = status !== AppState.IDLE && status !== AppState.COMPLETED && status !== AppState.ERROR;

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <nav className="p-6 flex justify-between items-center border-b border-white/10 sticky top-0 bg-black/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <i className="fa-solid fa-music text-white text-xl"></i>
          </div>
          <h1 className="text-xl font-bold tracking-tight">FlyerBeat <span className="text-blue-400">AI</span></h1>
        </div>
        <div className="hidden md:block text-sm text-gray-400 font-medium">
          Create • Visualize • Hear
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column: Input */}
          <section className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold leading-tight">Bring your song to <span className="gradient-text">life.</span></h2>
              <p className="text-gray-400 text-lg">Generate professional flyers, unique lyrics, and an AI-voiced preview in seconds.</p>
            </div>

            <form onSubmit={handleGenerate} className="space-y-6 glass p-8 rounded-3xl">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Song Topic or Concept</label>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. A neon-lit night in Tokyo, a heartbreak in the rain, or a summer beach party..."
                  className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none min-h-[120px] transition-all"
                  required
                />
              </div>

              <div className="space-y-4">
                {/* Image Selection Area */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider flex justify-between">
                    <span>Flyer Artwork</span>
                    <span className="text-blue-400 text-[10px] font-bold">OPTIONAL</span>
                  </label>
                  
                  <div className="flex items-center gap-4">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="hidden" 
                      ref={fileInputRef} 
                    />
                    {!userImage ? (
                      <button 
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full h-24 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:border-blue-500 hover:text-blue-400 transition-all bg-white/5"
                      >
                        <i className="fa-solid fa-cloud-arrow-up text-xl mb-1"></i>
                        <span className="text-xs font-bold uppercase tracking-tight">Upload Custom Image</span>
                        <span className="text-[10px] opacity-60 mt-1">(Leave empty to generate AI image)</span>
                      </button>
                    ) : (
                      <div className="w-full flex items-center gap-4 bg-white/5 p-3 rounded-2xl border border-white/10">
                        <img src={userImage} alt="User upload preview" className="w-16 h-16 object-cover rounded-xl border border-white/20" />
                        <div className="flex-1 overflow-hidden">
                          <p className="text-xs font-bold text-gray-300 truncate">Custom Artwork Selected</p>
                          <button 
                            type="button" 
                            onClick={() => setUserImage(null)}
                            className="text-[10px] font-bold text-red-400 uppercase tracking-widest mt-1 hover:text-red-300 transition-colors"
                          >
                            Remove Image
                          </button>
                        </div>
                        <i className="fa-solid fa-check-circle text-green-500 text-xl mr-2"></i>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Genre</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {genres.map(g => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGenre(g)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          genre === g 
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Select AI Voice & Tone</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {voices.map(v => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVoice(v.id)}
                        className={`px-3 py-4 rounded-2xl text-xs transition-all flex flex-col items-center gap-2 border ${
                          selectedVoice === v.id 
                          ? 'bg-purple-600/20 text-white border-purple-500 shadow-lg shadow-purple-500/10' 
                          : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10'
                        }`}
                      >
                        <i className={`fa-solid ${v.icon} text-lg ${selectedVoice === v.id ? 'text-purple-400' : 'text-gray-500'}`}></i>
                        <div className="text-center">
                          <span className="font-bold block uppercase tracking-tighter text-[10px] mb-0.5">{v.label}</span>
                          <span className="opacity-70 font-medium block leading-tight">{v.tone}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isProcessing ? (
                  <>
                    <i className="fa-solid fa-circle-notch animate-spin"></i>
                    <span>{status === AppState.GENERATING_LYRICS ? 'Writing Lyrics...' : status === AppState.GENERATING_IMAGE ? 'Setting Artwork...' : 'Synthesizing Audio...'}</span>
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                    <span>Generate Creative Suite</span>
                  </>
                )}
              </button>

              {error && (
                <p className="text-red-400 text-sm text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">
                  <i className="fa-solid fa-circle-exclamation mr-2"></i>
                  {error}
                </p>
              )}
            </form>
          </section>

          {/* Right Column: Output */}
          <section className="space-y-6">
            {!songData && !isProcessing && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-white/5 rounded-3xl bg-white/2">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <i className="fa-solid fa-rocket text-gray-500 text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-400">Ready to Launch</h3>
                <p className="text-gray-500 max-w-xs mt-2">Enter your concept and genre to see the magic happen.</p>
              </div>
            )}

            {isProcessing && (
              <div className="space-y-6 animate-pulse">
                <div className="aspect-square w-full bg-white/5 rounded-3xl flex items-center justify-center">
                  <div className="text-center">
                     <i className={`fa-solid ${userImage ? 'fa-image' : 'fa-palette'} text-4xl text-gray-600 mb-4`}></i>
                     <p className="text-gray-500">{userImage ? 'Processing your artwork...' : 'Creating your visual...'}</p>
                  </div>
                </div>
                <div className="h-40 bg-white/5 rounded-3xl"></div>
              </div>
            )}

            {songData && !isProcessing && (
              <div className="space-y-8 animate-in fade-in duration-700">
                {/* Visual Preview */}
                <div className="relative group">
                  {flyerUrl ? (
                    <img src={flyerUrl} alt="Generated Flyer" className="w-full aspect-square object-cover rounded-3xl shadow-2xl border border-white/10" />
                  ) : (
                    <div className="w-full aspect-square bg-gray-900 rounded-3xl flex items-center justify-center">
                      <p className="text-gray-500">Image failed to load</p>
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
                      {genre} • {songData.mood}
                    </span>
                  </div>
                </div>

                {/* Audio Preview Component */}
                <div className="flex justify-center">
                  <AudioPreview audioData={audioBuffer} />
                </div>

                {/* Text Content */}
                <div className="glass p-8 rounded-3xl space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-1">Title</h3>
                    <h4 className="text-3xl font-bold">{songData.title}</h4>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-bold text-purple-400 uppercase tracking-widest mb-4">Lyrics</h3>
                    <div className="prose prose-invert max-w-none">
                      <pre className="whitespace-pre-wrap font-sans text-gray-300 leading-relaxed text-lg italic">
                        {songData.lyrics}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer / Mobile Nav Background */}
      <footer className="mt-12 text-center text-gray-600 text-sm px-6">
        <p>© 2024 FlyerBeat AI • Powered by Gemini 3</p>
      </footer>
    </div>
  );
};

export default App;
