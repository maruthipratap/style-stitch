import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const MobileAR = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  
  const [cameraActive, setCameraActive] = useState(false);
  const [hasCameraError, setHasCameraError] = useState(false);
  const [lightingOn, setLightingOn] = useState(true);
  const [physicsOn, setPhysicsOn] = useState(false);
  const [hdrOn, setHdrOn] = useState(true);
  const [flashActive, setFlashActive] = useState(false);
  const [selectedGarment, setSelectedGarment] = useState(0);

  // Stitch Mock assets list
  const garments = [
    {
      name: 'Emerald Silk Dress',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLvRHWbW0EXRx2FkwX1Zol_T6FXUF0IB5FHP2Mqz-Bt_0wXGqDbIsGeld7cQtt55f3l8hlixkMPexugXQWXH6Q0aDbCvtOA71o_Vhtz2n0QVP9MQNffk6sCbXumkvg5i2WIthZHkjkzS6TxmopnUGW3qBslQOy5An4KvrElq-MU6gmND90dgw8lxFzXf7UtEXguACR25otaZZyrjjbp1YSkj_UdFCuELLMawgyioP7nEbP9WXeh7LIsxSA',
      overlayImage: 'https://lh3.googleusercontent.com/aida/AP1WRLuuQhP98BBns0gVvTgpIf71GnTj-jLR-jRwOwZDaSXBODw3eIBSLD37twacGUNxGEC4L_9OdfpFMygVQc4xXnQm9BB2n-yEimiqJ_V7JdvpVMimlApxSUAAZHXFRKZEgkmk9fbT9zqHBoHtZp2zwMHbfselwOJL_wQRolBfBoMzKmjxWdRtTyKGW78b_vLy6BOjodi6A9nCrKeevPWsJAR9MGxjU-N7gU1QhGyoZf2ABUefawKWOFNpWNk'
    },
    {
      name: 'Cream Blazer',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLv4PgdMLqMYVmLM0e4dd_b8YYCQnujANr4W-65GSPGmd1xrF4OaiAfSxCkWoU_7FxJovHgphyC01h_GBEmR46Bx9s_onuDWpoREZ7sn3Lx26d3dO4U1lGI7Ju3q2gLkJ2cdpqXGPjLfZhycc1xR6wUGFvK8xo4mXdoFLI9kc7OKlABtXusMjRWFSx59CgGF1DO1UkyzckOI-s7_UC0fWqN7vx1ayHoZzBZYTmwIZbkvzcyXJ1CJOzbih0w',
      overlayImage: 'https://lh3.googleusercontent.com/aida/AP1WRLvPaMkTi8H14prjzVuWURzcC-hRTkUtqYx0YXs3i5ETgk6F6PhnJ7xT0b3PCAa81h_h5TvyoQgS_DBANlxdoopAC9Luoaz28JCXZce3-S3oodzd4iVM9LP-hgaBKyP-oxBIhWomZ-NHu_mQAQ6Ri3BDJYFNN8CNfgZ21cTZGSn9hCFDId-M-FLDNk2mltUmh4XHwl5fLvb6CqEp_xnQDKdMCKsn11a_Yzfr-BCpXz8g-jXMhUwMcSUvVj8'
    },
    {
      name: 'Denim Jacket',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLtSoE9ozIZzIxk-BbsS2Ym7TKnD1iEspYeVOdVmQKjMibCRILhc5f7h7dEq0rjuLGZDZVhIMyoiRKINHQWDbq-kBc7d25u3VnccAAFQnejKXviFPUFM5qR9nq8SGWxpAovA0mjabhCPJlLcTabBZFGmS_w4y1XH-iEzaED_UWRFBYVIMqBoGA_ujzNuiHpwpSQN8T3DL6Uf1JyMQkJBhHi2FltrUd04cEC_Gv6ll4PGefvu8QMHuhuWFJ4',
      overlayImage: 'https://lh3.googleusercontent.com/aida/AP1WRLv1jOgA4p-IC0g_8cRj8px12Q7bQWPkiIJSZktjY5JG6BeQUifzLpAVM2ljr9X-NtwuLzYmXwHpew5jlCxKUCNQkOinmikqh_YaNnFixXGDCrT6Q8oAqy2j0E8rjNAdlSqp_ZiOg3lUocPPV6zjVjlPd8v3-Uhv8A108efLLVV_13KIzLhaozG_ofLRwrqYHo48pijemosxDmcoMqGQTwTyEaoUAVDQY3u4mt7s_PMwsEYhPA5aWjfiWA'
    },
    {
      name: 'Silk Scarf',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLvk9oVKuNlz-ygyoiLI_-MeV3yVDl1FPGhBL-tbDd_tWujF3Dr48a7kL_s6zuypWB-c8gXv0gD-OWexHOn4jh3g3_stR612uAJlmWZhVXcIIDWl8C4hfps_mkHBJFrG33EQp9VLtZ7VLtn7LWxCghu_dy56QbcEBKmiU_9czT4Q6FWLbVmLeB90n_Yu9b9TCYJoZpXfR1bKmBDwBLDcyly1q1QUwECC-HPQFUWKjclqJ4Xi9mUGKTWYzw',
      overlayImage: 'https://lh3.googleusercontent.com/aida/AP1WRLtkrX9V_mRbodV03JoFgAJk7KMmnpXxQDkUXOIuxQ8XBCRM2VHm3ypVKyDEsT30GtXClf1BuhwtystgakzS-XCrCE8GQnBpLCj3MfI7xmF9JjBnYcuKX3DKJRTVwL65lfxRMvPlOsuxVQVyX4JPqUSsZ4oWDE3jbE_jeysCYayrCEsG9O8_U1ELyXtbCzucLCY6khTzhjFEkoXBvjb7Gg8vN-hlNbf3072foTthBzwDAoDgL4jMCEB9ka0'
    }
  ];

  useEffect(() => {
    // Start camera stream
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraActive(true);
        }
      } catch (err) {
        console.warn('Failed to access camera, using fallback overlay:', err);
        setHasCameraError(true);
      }
    };

    startCamera();

    return () => {
      // Stop media tracks on unmount
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    setFlashActive(true);
    // Vibrate device if supported
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    setTimeout(() => {
      setFlashActive(false);
      toast.success('Snap captured and saved to styling logs!');
    }, 150);
  };

  const handleToggleCamera = async () => {
    // Toggles between front and back camera (facingMode)
    try {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach((track) => track.stop());
      }
      setCameraActive(false);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      toast.error('Could not switch cameras.');
    }
  };

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden select-none">
      
      {/* ─── Shutter Flash Effect Overlay ─── */}
      <div 
        className={`absolute inset-0 bg-white z-50 pointer-events-none transition-opacity duration-150 ${flashActive ? 'opacity-100' : 'opacity-0'}`} 
      />

      {/* ─── AR Scanner laser sweep ─── */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary-container to-transparent z-30 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--stitch-primary-container), transparent)',
          animation: 'scan 3.5s ease-in-out infinite',
          top: '30%',
          height: '3px'
        }}
      />
      <style>{`
        @keyframes scan {
          0% { top: 20%; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { top: 80%; opacity: 0; }
        }
      `}</style>

      {/* ─── Main Viewport Background ─── */}
      <div className="absolute inset-0 z-10 w-full h-full flex items-center justify-center bg-black">
        {hasCameraError ? (
          // Fallback static high fidelity fashion background
          <img
            alt="Virtual Try On view"
            className={`w-full h-full object-cover opacity-90 transition-all duration-500 scale-105 ${
              lightingOn ? 'brightness-110 saturate-105' : 'brightness-90 saturate-95'
            } ${physicsOn ? 'animate-float' : ''}`}
            style={{
              filter: hdrOn ? 'contrast(1.05) saturate(1.1)' : 'none'
            }}
            src={garments[selectedGarment].overlayImage}
          />
        ) : (
          // Live Webcam Feed
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover transform scale-x-[-1]"
            />
            {/* Superimposed Garment mesh placeholder overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <img
                src={garments[selectedGarment].image}
                alt="Garment Overlay"
                className={`w-52 md:w-64 opacity-75 transform transition-all duration-300 ${
                  physicsOn ? 'animate-[float_2.5s_ease-in-out_infinite]' : ''
                }`}
                style={{
                  filter: 'drop-shadow(0 10px 20px rgba(0, 106, 97, 0.4))'
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* ─── Top Controls Overlay ─── */}
      <div className="absolute top-0 left-0 w-full px-6 pt-14 flex justify-between items-start z-40 pointer-events-none">
        <div className="flex flex-col gap-2 pointer-events-auto">
          <h1 className="text-2xl font-bold text-white drop-shadow-md" style={{ fontFamily: "'Playfair Display', serif" }}>StyleStitch</h1>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/20">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse" style={{ backgroundColor: 'var(--stitch-primary-container)' }}></span>
            <span className="text-[10px] font-bold tracking-widest text-on-surface">AR LIVE MIRROR</span>
          </div>
        </div>
        
        {/* Navigation Exit / Flip buttons */}
        <div className="flex gap-4 pointer-events-auto">
          <button 
            onClick={handleToggleCamera}
            aria-label="Switch Camera"
            className="w-12 h-12 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:bg-white transition-colors"
          >
            <span className="material-symbols-outlined">flip_camera_ios</span>
          </button>
          <button 
            onClick={() => navigate(-1)}
            aria-label="Exit AR" 
            className="w-12 h-12 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:bg-white transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
      </div>

      {/* ─── Confidence Gauge Widget (Left Side) ─── */}
      <div className="absolute left-6 top-1/3 z-40">
        <div className="bg-white/70 backdrop-blur-md p-4 rounded-3xl border border-white/20 flex flex-col items-center gap-3 shadow-[0_20px_40px_rgba(107,95,91,0.08)]">
          <div className="relative w-16 h-16">
            <svg className="w-full h-full -rotate-90">
              <circle cx="32" cy="32" fill="transparent" r="28" stroke="rgba(108, 122, 119, 0.2)" strokeWidth="4"></circle>
              <circle 
                cx="32" 
                cy="32" 
                fill="transparent" 
                r="28" 
                stroke="var(--stitch-primary-container)" 
                strokeWidth="4"
                strokeDasharray="175" 
                strokeDashoffset="14" // approx 92%
              ></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-on-surface">92%</span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-[9px] font-bold uppercase tracking-tighter text-on-surface-variant">Fit Match</p>
            <p className="text-[10px] font-bold text-primary" style={{ color: 'var(--brand-primary)' }}>High Confidence</p>
          </div>
        </div>
      </div>

      {/* ─── Settings Toggles (Right Side) ─── */}
      <div className="absolute right-6 top-1/3 z-40 flex flex-col gap-4">
        <div className="bg-white/70 backdrop-blur-md p-2 rounded-full border border-white/20 flex flex-col gap-4 shadow-sm">
          <button 
            onClick={() => setLightingOn(!lightingOn)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              lightingOn ? 'bg-primary text-white shadow-lg' : 'hover:bg-white/50 text-on-surface-variant'
            }`}
            style={{ backgroundColor: lightingOn ? 'var(--brand-primary)' : '' }}
          >
            <span className="material-symbols-outlined">wb_sunny</span>
          </button>
          
          <button 
            onClick={() => setPhysicsOn(!physicsOn)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              physicsOn ? 'bg-primary text-white shadow-lg' : 'hover:bg-white/50 text-on-surface-variant'
            }`}
            style={{ backgroundColor: physicsOn ? 'var(--brand-primary)' : '' }}
          >
            <span className="material-symbols-outlined">waves</span>
          </button>
          
          <button 
            onClick={() => {
              setHdrOn(!hdrOn);
              toast(`HDR modes toggled ${!hdrOn ? 'ON' : 'OFF'}`);
            }}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              hdrOn ? 'bg-primary text-white shadow-lg' : 'hover:bg-white/50 text-on-surface-variant'
            }`}
            style={{ backgroundColor: hdrOn ? 'var(--brand-primary)' : '' }}
          >
            <span className="material-symbols-outlined">camera_enhance</span>
          </button>
        </div>
        
        <div className="bg-white/70 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-center text-on-surface-variant">
          {hdrOn ? 'HDR ON' : 'HDR OFF'}
        </div>
      </div>

      {/* ─── Bottom Viewports Toggles & Trigger ─── */}
      <div className="absolute bottom-0 left-0 w-full pb-10 z-45">
        
        {/* Horizontal scroll selection for garments */}
        <div className="w-full overflow-hidden mb-6">
          <div className="flex gap-4 px-6 overflow-x-auto no-scrollbar pb-3">
            {garments.map((g, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedGarment(idx)}
                className={`flex-shrink-0 w-20 h-28 rounded-2xl p-0.5 cursor-pointer transition-all duration-300 ${
                  selectedGarment === idx 
                    ? 'bg-gradient-to-tr from-primary-container to-secondary shadow-lg scale-105' 
                    : 'bg-white/70 backdrop-blur-md border border-white/20 opacity-70'
                }`}
                style={{
                  background: selectedGarment === idx ? 'linear-gradient(135deg, var(--stitch-primary-container) 0%, var(--brand-accent) 100%)' : ''
                }}
              >
                <div className="w-full h-full rounded-xl bg-white overflow-hidden relative">
                  <img
                    alt={g.name}
                    className="w-full h-full object-cover"
                    src={g.image}
                  />
                  {selectedGarment === idx && (
                    <div className="absolute inset-0 bg-primary/25 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,106,97,0.25)' }}>
                      <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action capture trigger buttons bar */}
        <div className="flex items-center justify-around px-8">
          
          <button 
            onClick={() => navigate('/closet')}
            className="flex flex-col items-center gap-1 group pointer-events-auto"
          >
            <div className="w-12 h-12 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center group-active:scale-95 transition-transform border border-white/10 text-on-surface-variant hover:bg-white">
              <span className="material-symbols-outlined">collections</span>
            </div>
            <span className="text-[9px] font-bold text-white drop-shadow-sm uppercase tracking-wider">Closet</span>
          </button>

          {/* Trigger capture shutter */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-full border border-white/30 animate-ping opacity-25"></div>
            <button
              onClick={handleCapture}
              className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1.5 shadow-2xl bg-transparent active:scale-95 transition-transform"
            >
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-primary-container/20 border border-primary-container" style={{ borderColor: 'var(--stitch-primary-container)' }}></div>
              </div>
            </button>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white drop-shadow-md whitespace-nowrap tracking-widest uppercase">STITCH SNAP</span>
          </div>

          <button 
            onClick={() => {
              toast.success('AR Try-On shared to profile feed!');
            }}
            className="flex flex-col items-center gap-1 group pointer-events-auto"
          >
            <div className="w-12 h-12 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center group-active:scale-95 transition-transform border border-white/10 text-on-surface-variant hover:bg-white">
              <span className="material-symbols-outlined">ios_share</span>
            </div>
            <span className="text-[9px] font-bold text-white drop-shadow-sm uppercase tracking-wider">Share</span>
          </button>

        </div>
      </div>

    </div>
  );
};

export default MobileAR;
