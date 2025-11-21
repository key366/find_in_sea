import React from 'react'
import { http } from '../api/http'
import { getBio } from '../api/bio'

export const Favorites: React.FC = () => {
  const [list, setList] = React.useState<any[]>([])
  
  React.useEffect(() => {
    const loadFavorites = async () => {
      const { data } = await http.get('/user/favorites', { headers: { 'X-User': localStorage.getItem('xuser') || 'user1' } })
      const ids = data.items as string[]
      // Fetch details for each favorite
      const details = await Promise.all(ids.map(id => getBio(id).catch(() => null)))
      setList(details.filter(Boolean))
    }
    loadFavorites()
  }, [])

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        {list.map(it => (
          <div key={it.id} style={{ background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <img src={it.imgUrl} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} />
            <div style={{ padding: 8 }}>
              <div style={{ fontWeight: 'bold', fontSize: 14 }}>{it.cnName}</div>
              <div style={{ fontSize: 12, color: '#999' }}>{it.enName}</div>
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && <div style={{ textAlign: 'center', color: '#999', marginTop: 40 }}>暂无收藏</div>}
    </div>
  )
}
