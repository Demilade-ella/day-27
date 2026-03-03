import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import './RelicTube.css';

const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY; 

const theme = {
  cyan: '#00f3ff',
  bg: 'rgba(0, 10, 20, 0.85)',
  border: '1px solid rgba(0, 243, 255, 0.3)',
  font: '"JetBrains Mono", monospace'
};

const RelicTube = () => {
  const [videoId, setVideoId] = useState("dQw4w9WgXcQ");
  const [search, setSearch] = useState("");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchVideos = async (query) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&q=${query}&type=video&key=${API_KEY}`
      );
      const data = await response.json();
      if (data.items) {
        setVideos(data.items);
        setVideoId(data.items[0].id.videoId);
      }
    } catch (error) {
      console.error("NEURAL_LINK_ERROR:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    searchVideos("Cyberpunk Aesthetic 4K");
  }, []);

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', position: 'relative', color: theme.cyan, fontFamily: theme.font, overflow: 'auto' }}>

      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <Canvas>
          <Stars radius={100} depth={50} count={5000} factor={4} fade speed={1} />
        </Canvas>
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100vh' }}>

        <header style={{ 
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
          padding: '15px 40px', background: theme.bg, borderBottom: theme.border,
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '4px' }}>RELICTUBE</div>
          <input 
            type="text" 
            placeholder="Search..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchVideos(search)}
            style={{ 
              width: '40%', padding: '10px', background: 'rgba(0,0,0,0.5)', 
              border: `1px solid ${theme.cyan}`, color: theme.cyan, outline: 'none',
              fontFamily: theme.font, cursor: 'crosshair', transition: '0.2s'
            }}
          />
          <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>STATUS: ONLINE</div>
        </header>

        <main style={{ display: 'flex', flex: 1, padding: '20px', gap: '20px', height: 'auto' }}>

          <div style={{ flex: 3, display: 'flex', flexDirection: 'column', minWidth: '600px' }}>
            <div style={{ 
              position: 'relative', width: '100%', paddingTop: '56.25%', 
              background: '#000', border: `1px solid ${theme.cyan}`,
              boxShadow: `0 0 20px rgba(0, 243, 255, 0.2)`
            }}>
              <iframe 
                title='RelicTube Video Player'
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>

            <div style={{ padding: '20px 0', borderTop: `1px solid ${theme.border}` }}>
              <h2 style={{ fontSize: '1.4rem', margin: 0 }}>DATA_STREAM: {search || "Neural_Default_Output.mp4"}</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', opacity: 0.6, fontSize: '0.9rem' }}>
              </div>
            </div>
          </div>

          <div style={{
            flex: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            minWidth: '300px', 
            maxHeight: 'calc(100vh - 100px)',
            position: 'sticky',
            top: '20px',
            zIndex: 10
          }}>
            {loading ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px', gap: '20px' }}>
                <div className="relic-spinner"></div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '2px', animate: 'pulse 2s infinite' }}>
                  SYNCING_NEURAL_NODES...
                </div>
              </div>
            ) : (
              videos.map((vid) => (
                <div 
                  key={vid.id.videoId} 
                  onClick={() => setVideoId(vid.id.videoId)}
                  style={{ 
                    display: 'flex', gap: '10px', padding: '10px', 
                    background: 'rgba(0, 243, 255, 0.05)', border: '1px solid transparent' 
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#00f3ff'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
                >
                  <img 
                    key={vid.id.videoId}
                    className="glitch-load"
                    src={vid.snippet.thumbnails.default.url} 
                    alt="thumb" 
                    style={{
                    width: '120px',
                    border: '1px solid rgba(255,255,255,0.1)'
                    }} 
                  />
                  <div style={{ fontSize: '0.7rem' }}>
                    <div style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: vid.snippet.title }} />
                    <div style={{ opacity: 0.5, marginTop: '5px' }}>{vid.snippet.channelTitle}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default RelicTube;