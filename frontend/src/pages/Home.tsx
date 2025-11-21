import React from 'react'
import { listBios } from '../api/bio'

export const Home: React.FC<{ navigate: (p: string)=>void }> = ({ navigate }) => {
  const [items, setItems] = React.useState<any[]>([])
  React.useEffect(() => { listBios().then(d => setItems(d.items)) }, [])

  return (
    <div style={{ padding: '16px', background: '#fff', minHeight: '100vh' }}>
      {/* Search Bar */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        background: '#f5f5f5', 
        borderRadius: '20px', 
        padding: '8px 16px',
        marginBottom: '24px'
      }}>
        <span style={{ marginRight: '8px', color: '#999' }}>🔍</span>
        <input 
          placeholder="搜索" 
          style={{ 
            border: 'none', 
            background: 'transparent', 
            flex: 1, 
            fontSize: '14px',
            color: '#333'
          }} 
        />
        <span style={{ color: '#4095E5' }}>⚡</span>
      </div>

      {/* Featured Section (Turtle) */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ 
          height: '200px', 
          borderRadius: '16px', 
          background: 'linear-gradient(45deg, #85FFBD 0%, #FFFB7D 100%)', // Placeholder gradient
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
           {/* Placeholder for Turtle Image */}
           <span style={{ fontSize: '60px' }}>🐢</span>
           <div style={{
             position: 'absolute',
             bottom: '16px',
             left: '16px',
             color: '#fff',
             fontWeight: 'bold',
             textShadow: '0 2px 4px rgba(0,0,0,0.3)'
           }}>
             探索海洋的奥秘
           </div>
        </div>
      </div>

      {/* Secondary Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        <div style={{ 
          height: '120px', 
          borderRadius: '16px', 
          background: '#8BC6EC', 
          backgroundImage: 'linear-gradient(135deg, #8BC6EC 0%, #9599E2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          🌊 深海潜水
        </div>
        <div style={{ 
          height: '120px', 
          borderRadius: '16px', 
          background: '#D9AFD9', 
          backgroundImage: 'linear-gradient(0deg, #D9AFD9 0%, #97D9E1 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          🖼️ 艺术画廊
        </div>
      </div>

      {/* Recent Items List (from DB) */}
      <h3 style={{ marginTop: '24px', marginBottom: '16px', color: '#333' }}>最近更新</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {items.map(it => (
          <div key={it.id} onClick={() => navigate(`/bio/${it.id}`)} style={{
            display: 'flex',
            alignItems: 'center',
            padding: '12px',
            background: '#f9f9f9',
            borderRadius: '12px',
            cursor: 'pointer'
          }}>
            <div style={{ 
              width: '50px', 
              height: '50px', 
              borderRadius: '8px', 
              background: '#eee', 
              marginRight: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {it.imgUrl ? <img src={it.imgUrl} alt={it.cnName} style={{width:'100%', height:'100%', objectFit:'cover', borderRadius:'8px'}} /> : '📷'}
            </div>
            <div>
              <div style={{ fontWeight: 'bold', color: '#333' }}>{it.cnName}</div>
              <div style={{ fontSize: '12px', color: '#999' }}>{it.enName}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
