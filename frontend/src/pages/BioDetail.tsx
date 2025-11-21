import React from 'react'
import { getBio } from '../api/bio'

export const BioDetail: React.FC<{ id: string }> = ({ id }) => {
  const [bio, setBio] = React.useState<any | null>(null)
  React.useEffect(() => { getBio(id).then(setBio) }, [id])
  
  if (!bio) return <div style={{ padding: 20, textAlign: 'center' }}>加载中...</div>
  
  return (
    <div style={{ background: '#fff', minHeight: '100vh', paddingBottom: 80 }}>
      <div style={{ position: 'relative', height: 300 }}>
        <img 
          src={bio.imgUrl || 'https://via.placeholder.com/400x300?text=No+Image'} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        <div 
          onClick={() => history.back()}
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            width: 40,
            height: 40,
            background: 'rgba(0,0,0,0.5)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 20
          }}
        >
          ←
        </div>
      </div>
      
      <div style={{ padding: 24, marginTop: -20, background: '#fff', borderRadius: '20px 20px 0 0', position: 'relative' }}>
        <h1 style={{ fontSize: 28, marginBottom: 8, color: '#333' }}>{bio.cnName}</h1>
        <div style={{ fontSize: 16, color: '#666', marginBottom: 24, fontStyle: 'italic' }}>{bio.enName}</div>
        
        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          <span style={{ background: '#E3F2FD', color: '#4095E5', padding: '4px 12px', borderRadius: 12, fontSize: 12 }}>
            {bio.category || '海洋生物'}
          </span>
          <span style={{ background: '#F5F5F5', color: '#666', padding: '4px 12px', borderRadius: 12, fontSize: 12 }}>
            详细资料
          </span>
        </div>

        <div style={{ fontSize: 16, lineHeight: '1.6', color: '#444' }}>
          {bio.desc}
        </div>
      </div>
    </div>
  )
}
