import { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

const VideoPlayer = ({ videoUrl, poster }) => {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div data-testid="video-player" className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden group">
      <video
        ref={videoRef}
        src={videoUrl}
        poster={poster}
        className="w-full h-full"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      
      {/* Controls Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Center Play Button */}
        <button
          data-testid="play-pause-btn"
          onClick={togglePlay}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-[0_0_40px_rgba(124,58,237,0.6)] hover:scale-110 transition-transform"
        >
          {playing ? (
            <Pause className="w-10 h-10 text-white" fill="white" strokeWidth={0} />
          ) : (
            <Play className="w-10 h-10 text-white ml-1" fill="white" strokeWidth={0} />
          )}
        </button>
        
        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between">
          <button
            data-testid="mute-btn"
            onClick={toggleMute}
            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors"
          >
            {muted ? (
              <VolumeX className="w-5 h-5 text-white" strokeWidth={2} />
            ) : (
              <Volume2 className="w-5 h-5 text-white" strokeWidth={2} />
            )}
          </button>
          
          <button
            data-testid="fullscreen-btn"
            onClick={toggleFullscreen}
            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors"
          >
            <Maximize className="w-5 h-5 text-white" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;