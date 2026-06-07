import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

const MerchantConsole = () => {
  const [selectedTab, setSelectedTab] = useState('console'); // 'console', 'analytics', 'eco'
  const [digitalTwins, setDigitalTwins] = useState([
    {
      id: 'SS-24-EM01',
      name: 'Silk Drape Gown',
      material: 'Silk Chiffon',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLsv9jhWy9HtiQZa0YvvK906clVHAdnQOTur_iqyCdafMTFy-TsUfQa3DvdJ9nEL6p-7II2YzVM34YP-3NQo-k8DLcjNr0iwfEt9V2QQ830qCGi1P2miKIlAuPOPXR5wGP_1sniBaEOTuJjx9naorkNaK9btRygwz41SUt30cusRcVkHoA3N53IvOgLo_8Jy05tR-lLT9AJ0bzm0WFrTJ930aerT1BcM_dySCTazNej5ZqAij1LZ-fXZ-Js',
      status: 'Live',
      accuracy: '99.8% Fit Accuracy',
      tryons: '12.4k Try-ons'
    },
    {
      id: 'SS-24-BZ42',
      name: 'Tech-Wool Blazer',
      material: 'Merino Hybrid',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLuvOxyOgNKevdJNs8lKl-02BHH5NxSkSSQNTTxFIgDBPeyQUHRrE2tnSw7OtYzP3RpUENitxVdJ7Rj2HaSS9pD1mrnSHEVwasZCV_FV77cyWXr7t-Iu6GZyRuUYq1-07Q30eW17bs9cxtIKkNQKXhaCHlFK0s5EJe-U2eoDt3Pmu3uhndlHRWJ1YCLVFps8qPVdy-wsSMDN6BQuz98xIL9Z6zYSN3OlROu_mGe592IDBIDQDVLF0gYBB2g',
      status: 'Processing',
      accuracy: 'Simulating Physics...',
      tryons: 'Mesh Processing'
    },
    {
      id: 'SS-24-KS09',
      name: 'Cashmere Knit Set',
      material: 'Pure Cashmere',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLtQwFkEIQE4f5vlIwpzV2-Lk4NiSKUektwTM2DP-DbmfL_Qqi4R_hqNXUrgAgds7VdLZ177-YUD9OqOd2FxwtNFawwouLRH7jDc2ECKOnekiuTkJIpdJ73lPu2ilVxw3SSHYS3kdrGj_wD62x2mcEUnw6vu-T9ciVqc2Ily9We0kXYevXRZNPe964mILHgh-uShn2ug6HKpiKeGk8FhIkI-_WGBOsbZh8pmHkdYsLJwpB52K9c1UR5XvbY',
      status: 'Warning',
      accuracy: 'LOD Issues Detected',
      tryons: 'Needs Optimization'
    }
  ]);

  const handleCreateDigitalTwin = () => {
    toast.success('Digital twin generation pipeline initiated for new upload!');
  };

  const handleDownloadReport = () => {
    toast.success('Downloading ESG sustainability report...');
  };

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--stitch-surface)', color: 'var(--stitch-on-surface)' }}>
      
      {/* Sidebar B2B Navigation Panel (Sticky on Left Desktop) */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-20 flex-col items-center py-8 bg-surface-container-low border-r border-outline/10 z-[60] gap-8" style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.1)' }}>
        <span className="material-symbols-outlined text-[32px]" style={{ color: 'var(--brand-primary)' }}>magic_button</span>
        <div className="flex flex-col gap-6">
          <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary-container text-white shadow-md" style={{ background: 'var(--brand-primary)' }}>
            <span className="material-symbols-outlined">dashboard</span>
          </button>
          <button onClick={() => toast('Inventory Management module loaded.')} className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-150 dark:hover:bg-gray-800 text-on-surface-variant transition-all">
            <span className="material-symbols-outlined">inventory_2</span>
          </button>
          <button onClick={() => toast('Analytics report module loaded.')} className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-150 dark:hover:bg-gray-800 text-on-surface-variant transition-all">
            <span className="material-symbols-outlined">query_stats</span>
          </button>
          <button onClick={() => toast('Style settings suggested.')} className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-150 dark:hover:bg-gray-800 text-on-surface-variant transition-all">
            <span className="material-symbols-outlined">settings_suggest</span>
          </button>
        </div>
        <div className="mt-auto">
          <button onClick={() => toast('Loading merchant guidelines...')} className="w-12 h-12 flex items-center justify-center rounded-full border border-outline/20">
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
      </aside>

      {/* Main Console Container */}
      <main className="pb-16 px-6 md:px-20 md:ml-20 max-w-[1440px] mx-auto">
        
        {/* Welcome Header */}
        <section className="py-12 border-b border-outline/10" style={{ borderColor: 'rgba(108,122,119,0.08)' }}>
          <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2" style={{ color: 'var(--brand-primary)' }}>Merchant Stitch Console</p>
          <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "'Playfair Display', serif" }}>
            Maison de Luxe <span className="italic font-normal text-primary" style={{ color: 'var(--brand-primary)' }}>Spring '24</span>
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mt-4" style={{ color: 'var(--stitch-on-surface-variant)' }}>
            Manage your digital atelier. View real-time conversion data, sustainability impact, and the health of your 3D assets.
          </p>
        </section>

        {/* Performance Overview Badges Widgets */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
          <div className="glass-card p-6 rounded-2xl border transition-all hover:bg-surface-container-high" style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.1)' }}>
            <div className="flex justify-between items-start mb-4">
              <span className="material-symbols-outlined text-primary p-3 bg-primary-container/20 rounded-xl" style={{ color: 'var(--brand-primary)', background: 'rgba(0,106,97,0.1)' }}>monitoring</span>
              <span className="text-primary bg-primary/10 px-3 py-1 rounded-full text-xs font-bold" style={{ color: 'var(--brand-primary)', background: 'rgba(0,106,97,0.1)' }}>+12.4%</span>
            </div>
            <h3 className="text-sm font-bold text-on-surface-variant mb-1" style={{ color: 'var(--stitch-on-surface-variant)' }}>Try-On Conversion</h3>
            <p className="text-3xl font-black font-heading">42.8%</p>
            <div className="mt-4 w-full bg-outline/10 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(108,122,119,0.1)' }}>
              <div className="bg-primary h-full w-[42.8%]" style={{ width: '42.8%', backgroundColor: 'var(--brand-primary)' }}></div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border transition-all hover:bg-surface-container-high" style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.1)' }}>
            <div className="flex justify-between items-start mb-4">
              <span className="material-symbols-outlined text-secondary p-3 bg-secondary-fixed/30 rounded-xl" style={{ color: 'var(--brand-accent)', background: 'rgba(174,48,41,0.1)' }}>public</span>
              <span className="text-secondary bg-secondary/10 px-3 py-1 rounded-full text-xs font-bold" style={{ color: 'var(--brand-accent)', background: 'rgba(174,48,41,0.1)' }}>Top 5%</span>
            </div>
            <h3 className="text-sm font-bold text-on-surface-variant mb-1" style={{ color: 'var(--stitch-on-surface-variant)' }}>Virtual Reach</h3>
            <p className="text-3xl font-black font-heading">1.2M <span className="text-sm font-semibold opacity-60">Views</span></p>
            <p className="text-xs text-on-surface-variant mt-2" style={{ color: 'var(--stitch-on-surface-variant)' }}>Unique interactions across 84 markets.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl border transition-all hover:bg-surface-container-high" style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.1)' }}>
            <div className="flex justify-between items-start mb-4">
              <span className="material-symbols-outlined text-on-tertiary-fixed-variant p-3 bg-tertiary-fixed rounded-xl" style={{ color: 'var(--stitch-on-surface-variant)', background: 'var(--stitch-surface-dim)' }}>verified_user</span>
              <span className="text-on-surface-variant/70 text-xs font-bold">Optimized</span>
            </div>
            <h3 className="text-sm font-bold text-on-surface-variant mb-1" style={{ color: 'var(--stitch-on-surface-variant)' }}>Digital Asset Health</h3>
            <p className="text-3xl font-black font-heading">98.2%</p>
            <p className="text-xs text-on-surface-variant mt-2" style={{ color: 'var(--stitch-on-surface-variant)' }}>152 high-fidelity models active.</p>
          </div>
        </section>

        {/* Columns Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-4">
          
          {/* Left Side: Digital Twins Grid */}
          <section className="lg:col-span-8 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Digital Twins <span className="text-sm font-normal text-on-surface-variant ml-2" style={{ color: 'var(--stitch-on-surface-variant)' }}>({digitalTwins.length} Active Assets)</span>
              </h3>
              <div className="flex gap-2">
                <button onClick={handleCreateDigitalTwin} className="flex items-center gap-1.5 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold border border-primary/20 hover:scale-[1.02] active:scale-95 transition-transform" style={{ color: 'var(--brand-primary)', borderColor: 'rgba(0,106,97,0.2)' }}>
                  <span className="material-symbols-outlined text-[16px]">add</span>
                  New Twin
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {digitalTwins.map((twin) => (
                <div key={twin.id} className="glass-card rounded-2xl overflow-hidden border group flex flex-col justify-between" style={{ background: 'var(--stitch-surface-container)', borderColor: 'rgba(108,122,119,0.1)' }}>
                  
                  {/* Photo Container */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 border-b border-gray-100 dark:border-gray-800">
                    <img
                      src={twin.image}
                      alt={twin.name}
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        twin.status === 'Processing' ? 'grayscale opacity-60' : ''
                      }`}
                    />
                    
                    {/* Overlays */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                      {twin.status === 'Live' && (
                        <>
                          <span className="bg-primary text-white text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-wider text-center" style={{ backgroundColor: 'var(--brand-primary)' }}>Live</span>
                          <span className="bg-white/90 backdrop-blur-sm text-on-surface text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">{twin.accuracy}</span>
                        </>
                      )}
                      
                      {twin.status === 'Processing' && (
                        <span className="bg-white/95 backdrop-blur-md text-primary text-[9px] font-bold px-2.5 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1" style={{ color: 'var(--brand-primary)' }}>
                          <span className="material-symbols-outlined animate-spin text-[12px]">sync</span>
                          Processing Mesh
                        </span>
                      )}

                      {twin.status === 'Warning' && (
                        <span className="bg-brand-accent text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider" style={{ backgroundColor: 'var(--brand-accent)' }}>
                          LOD Warning
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-md font-bold" style={{ color: 'var(--stitch-on-surface)' }}>{twin.name}</h4>
                      <p className="text-[10px] text-on-surface-variant" style={{ color: 'var(--stitch-on-surface-variant)' }}>ID: {twin.id} • {twin.material}</p>
                    </div>

                    <div className="flex justify-between items-center pt-2" style={{ borderTop: '1px solid rgba(108,122,119,0.1)' }}>
                      <span className={`text-xs font-bold ${twin.status === 'Warning' ? 'text-secondary' : 'text-primary'}`} style={{ color: twin.status === 'Warning' ? 'var(--brand-accent)' : 'var(--brand-primary)' }}>
                        {twin.tryons}
                      </span>
                      <button onClick={() => toast(`Loading twin parameter specs for ${twin.name}`)} className="material-symbols-outlined text-on-surface-variant hover:text-primary" style={{ color: 'var(--stitch-on-surface-variant)' }}>more_vert</button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </section>

          {/* Right Side: Sidebar ESG report & Heatmaps */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Sustainability Console */}
            <div className="glass-card p-6 rounded-3xl border" style={{ background: 'rgba(0, 106, 97, 0.03)', borderColor: 'rgba(0, 106, 97, 0.15)' }}>
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-primary bg-white dark:bg-brand-surface-dark p-2 rounded-xl shadow-sm" style={{ color: 'var(--brand-primary)' }}>eco</span>
                <h3 className="text-lg font-bold" style={{ color: 'var(--stitch-on-surface)' }}>Sustainability</h3>
              </div>
              
              <div className="flex items-end gap-2 mb-4">
                <span className="text-5xl font-black" style={{ color: 'var(--brand-primary)', fontFamily: "'Playfair Display', serif" }}>A+</span>
                <span className="text-xs font-bold text-on-surface-variant mb-1" style={{ color: 'var(--stitch-on-surface-variant)' }}>Eco-Score</span>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-white/60 dark:bg-brand-surface-dark/60 rounded-2xl border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider" style={{ color: 'var(--stitch-on-surface-variant)' }}>CO2 Savings</p>
                  <p className="text-xl font-bold mt-1" style={{ color: 'var(--stitch-on-surface)' }}>14.2 Tons</p>
                  <p className="text-xs text-primary mt-1 flex items-center gap-1 font-semibold" style={{ color: 'var(--brand-primary)' }}>
                    <span className="material-symbols-outlined text-[14px]">arrow_downward</span>
                    Reduced return logistics
                  </p>
                </div>

                <div className="p-4 bg-white/60 dark:bg-brand-surface-dark/60 rounded-2xl border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider" style={{ color: 'var(--stitch-on-surface-variant)' }}>Physical Waste Avoided</p>
                  <p className="text-xl font-bold mt-1" style={{ color: 'var(--stitch-on-surface)' }}>3,400 <span className="text-xs font-normal opacity-70">units</span></p>
                  <p className="text-xs text-on-surface-variant mt-1" style={{ color: 'var(--stitch-on-surface-variant)' }}>Virtual samples avoided.</p>
                </div>
              </div>

              <button 
                onClick={handleDownloadReport}
                className="w-full mt-6 py-3 border rounded-full text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all"
                style={{ color: 'var(--brand-primary)', borderColor: 'rgba(0,106,97,0.3)' }}
              >
                Download ESG Report
              </button>
            </div>

            {/* Stitch Hotspots Analytics */}
            <div className="glass-card p-6 rounded-3xl border" style={{ background: 'var(--stitch-surface-container)', borderColor: 'rgba(108, 122, 119, 0.15)' }}>
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-on-surface-variant bg-white dark:bg-brand-surface-dark p-2 rounded-xl" style={{ color: 'var(--stitch-on-surface-variant)' }}>analytics</span>
                <h3 className="text-lg font-bold" style={{ color: 'var(--stitch-on-surface)' }}>Stitch Analytics</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--stitch-on-surface-variant)' }}>Try-On Hotspots (Body Engagement)</p>
                  
                  {/* Heatmap Visual representation */}
                  <div className="relative h-44 w-full bg-white dark:bg-brand-surface-dark rounded-2xl overflow-hidden border border-outline-variant/10 flex items-center justify-center">
                    <div className="absolute w-24 h-24 rounded-full blur-3xl opacity-40 animate-pulse" style={{ background: 'var(--brand-primary)', top: '10%', left: '20%' }} />
                    <div className="absolute w-16 h-16 rounded-full blur-2xl opacity-40 animate-pulse delay-1000" style={{ background: 'var(--brand-accent)', bottom: '10%', right: '20%' }} />
                    
                    <div className="relative z-10 flex flex-col items-center opacity-30 text-center">
                      <span className="material-symbols-outlined text-[48px]">accessibility_new</span>
                      <p className="text-[10px] font-bold uppercase tracking-widest mt-1">Heatmap Active</p>
                    </div>
                  </div>
                </div>

                {/* Fit Confidence Progress bars */}
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--stitch-on-surface-variant)' }}>Fit Confidence Distribution</p>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Petite/Athletic</span>
                        <span className="font-bold">88%</span>
                      </div>
                      <div className="w-full h-1.5 bg-outline/10 rounded-full overflow-hidden" style={{ background: 'rgba(108,122,119,0.1)' }}>
                        <div className="bg-primary h-full" style={{ width: '88%', backgroundColor: 'var(--brand-primary)' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Curvy/Plus</span>
                        <span className="font-bold">92%</span>
                      </div>
                      <div className="w-full h-1.5 bg-outline/10 rounded-full overflow-hidden" style={{ background: 'rgba(108,122,119,0.1)' }}>
                        <div className="bg-primary h-full" style={{ width: '92%', backgroundColor: 'var(--brand-primary)' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Tall/Broad</span>
                        <span className="font-bold">76%</span>
                      </div>
                      <div className="w-full h-1.5 bg-outline/10 rounded-full overflow-hidden" style={{ background: 'rgba(108,122,119,0.1)' }}>
                        <div className="bg-secondary-container h-full" style={{ width: '76%', backgroundColor: 'var(--brand-accent)' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </aside>

        </div>

      </main>

    </div>
  );
};

export default MerchantConsole;
