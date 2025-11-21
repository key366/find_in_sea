import React from 'react'
import { recognize, feedback } from '../api/recognize'

export const Recognize: React.FC = () => {
  const [file, setFile] = React.useState<File|undefined>()
  const [result, setResult] = React.useState<any|null>(null)
  const [loading, setLoading] = React.useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) {
      setFile(f)
      // Auto start recognize
      setLoading(true)
      recognize(f).then(r => {
        setResult(r)
        setLoading(false)
      })
    }
  }

  if (loading) {
    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
        <div style={{ fontSize: 18, marginBottom: 16 }}>正在识别中...</div>
        <div style={{ width: 40, height: 40, border: '4px solid #eee', borderTopColor: '#00C2FF', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (result) {
    return (
      <div style={{ padding: 16, background: '#fff', minHeight: '100%' }}>
        <img src={URL.createObjectURL(file!)} style={{ width: '100%', borderRadius: 16, marginBottom: 16 }} />
        
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 24 }}>{result.top.bioId === '1001' ? '小丑鱼' : '未知生物'}</h2>
          <div style={{ color: '#666' }}>置信度: {Math.round(result.top.confidence*100)}%</div>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          <button 
            style={{ flex: 1, padding: 12, background: '#4CAF50', color: '#fff', border: 'none', borderRadius: 8 }}
            onClick={()=>feedback(result.top.bioId, result.top.confidence, true)}
          >
            结果正确
          </button>
          <button 
            style={{ flex: 1, padding: 12, background: '#f44336', color: '#fff', border: 'none', borderRadius: 8 }}
            onClick={()=>feedback(result.top.bioId, result.top.confidence, false)}
          >
            纠错
          </button>
        </div>
        
        <button 
          style={{ width: '100%', marginTop: 16, padding: 12, background: '#eee', border: 'none', borderRadius: 8 }}
          onClick={() => { setResult(null); setFile(undefined); }}
        >
          重新识别
        </button>
      </div>
    )
  }

  return (
    <div style={{ height: '100vh', position: 'relative', background: '#000', overflow: 'hidden' }}>
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Clown_fish_in_the_Andaman_Coral_Reef.jpg/640px-Clown_fish_in_the_Andaman_Coral_Reef.jpg" 
        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} 
      />
      
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <h2 style={{ marginBottom: 8, fontSize: '32px', fontWeight: 'bold' }}>海洋生物识别</h2>
        <div style={{ marginBottom: 48, opacity: 0.9, fontSize: '16px' }}>探索海洋的奇妙生物</div>
        
        <label style={{ 
          background: '#4095E5', 
          padding: '16px 48px', 
          borderRadius: '30px', 
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(64, 149, 229, 0.4)'
        }}>
          <span style={{ fontSize: 24 }}>📷</span>
          <span style={{ fontSize: '18px', fontWeight: '500' }}>拍照识别</span>
          <input type='file' accept='image/*' onChange={handleFileChange} style={{ display: 'none' }} />
        </label>
      </div>
    </div>
  )
}
