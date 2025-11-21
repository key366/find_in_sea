import React from 'react'
import { resolveQR } from '../api/qr'

export const QRScan: React.FC<{ navigate: (p:string)=>void }> = ({ navigate }) => {
  const [code,setCode] = React.useState('EXH-1001')
  
  const handleScan = async () => {
    try {
      const r = await resolveQR(code)
      navigate(`/bio/${r.bioId}`)
    } catch {
      alert('无效的二维码')
    }
  }

  return (
    <div style={{ height: '100%', position: 'relative', background: '#000', overflow: 'hidden' }}>
      <div 
        onClick={() => window.history.back()}
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          zIndex: 10,
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          cursor: 'pointer'
        }}
      >
        ←
      </div>
      {/* Camera Viewfinder Simulation */}
      <div style={{ 
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
        background: 'url(https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=600&auto=format&fit=crop)',
        backgroundSize: 'cover',
        opacity: 0.5
      }}></div>

      <div style={{ position: 'absolute', top: '20%', left: '10%', right: '10%', aspectRatio: '1/1', border: '2px solid #00C2FF', borderRadius: 16, boxShadow: '0 0 0 9999px rgba(0,0,0,0.5)' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: 20, height: 20, borderTop: '4px solid #00C2FF', borderLeft: '4px solid #00C2FF', borderRadius: '4px 0 0 0' }}></div>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 20, height: 20, borderTop: '4px solid #00C2FF', borderRight: '4px solid #00C2FF', borderRadius: '0 4px 0 0' }}></div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 20, height: 20, borderBottom: '4px solid #00C2FF', borderLeft: '4px solid #00C2FF', borderRadius: '0 0 0 4px' }}></div>
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: 20, height: 20, borderBottom: '4px solid #00C2FF', borderRight: '4px solid #00C2FF', borderRadius: '0 0 4px 0' }}></div>
        
        <div style={{ 
          position: 'absolute', top: '50%', left: 0, right: 0, height: 2, 
          background: 'linear-gradient(90deg, transparent, #00C2FF, transparent)',
          animation: 'scan 2s linear infinite'
        }}></div>
        <style>{`@keyframes scan { 0% { top: 0; opacity: 0; } 50% { opacity: 1; } 100% { top: 100%; opacity: 0; } }`}</style>
      </div>

      <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <input 
            value={code} 
            onChange={e=>setCode(e.target.value)} 
            style={{ flex: 1, padding: 12, borderRadius: 8, border: 'none', background: 'rgba(255,255,255,0.9)' }}
            placeholder="输入模拟二维码内容"
          />
          <button 
            onClick={handleScan}
            style={{ padding: '0 24px', borderRadius: 8, border: 'none', background: '#00C2FF', color: '#fff', fontWeight: 'bold' }}
          >
            模拟扫描
          </button>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-around', color: '#fff' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔄</div>
            <span style={{ fontSize: 12 }}>翻转</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>⚡</div>
            <span style={{ fontSize: 12 }}>闪光灯</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🖼️</div>
            <span style={{ fontSize: 12 }}>相册</span>
          </div>
        </div>
      </div>
    </div>
  )
}
