
import React, { useEffect, useRef, useState } from 'react';

interface AudioPreviewProps {
  audioData: Uint8Array | null;
}

const AudioPreview: React.FC<AudioPreviewProps> = ({ audioData }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const decodeAudio = async (data: Uint8Array, ctx: AudioContext) => {
    const dataInt16 = new Int16Array(data.buffer);
    const numChannels = 1;
    const sampleRate = 24000;
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const playAudio = async () => {
    if (!audioData) return;
    
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    
    if (isPlaying) {
      sourceRef.current?.stop();
      setIsPlaying(false);
      return;
    }

    const buffer = await decodeAudio(audioData, audioCtxRef.current);
    const source = audioCtxRef.current.createBufferSource();
    source.buffer = buffer;
    source.connect(audioCtxRef.current.destination);
    source.onended = () => setIsPlaying(false);
    source.start();
    sourceRef.current = source;
    setIsPlaying(true);
  };

  useEffect(() => {
    return () => {
      sourceRef.current?.stop();
    };
  }, []);

  if (!audioData) return null;

  return (
    <button
      onClick={playAudio}
      className={`flex items-center gap-3 px-6 py-3 rounded-full font-semibold transition-all ${
        isPlaying ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-blue-600 text-white hover:bg-blue-700'
      }`}
    >
      <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
      {isPlaying ? 'Stop Preview' : 'Play Song Preview'}
    </button>
  );
};

export default AudioPreview;
