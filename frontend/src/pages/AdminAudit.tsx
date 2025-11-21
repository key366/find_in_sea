import React from 'react'
import { http } from '../api/http'

export const AdminAudit: React.FC = () => {
  const [bioId, setBioId] = React.useState('BIO-0001')
  const [status, setStatus] = React.useState('')
  const [loading, setLoading] = React.useState(false)

  const audit = async (pass: boolean) => {
    setLoading(true)
    try {
      const { data } = await http.post(`/admin/bio/${bioId}/audit`, { pass, reason: pass ? '' : '信息不完整' })
      setStatus(data.status)
      alert(pass ? '已通过审核' : '已驳回申请')
    } catch (e) {
      alert('操作失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginTop: 0, marginBottom: 20, color: '#333' }}>生物信息审核</h3>
        
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', marginBottom: 8, color: '#666', fontSize: 14 }}>生物 ID</label>
          <input 
            value={bioId} 
            onChange={e => setBioId(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '12px', 
              borderRadius: 8, 
              border: '1px solid #eee',
              background: '#f9f9f9',
              fontSize: 16,
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <button 
            onClick={() => audit(false)}
            disabled={loading}
            style={{ 
              flex: 1, 
              padding: '12px', 
              borderRadius: 25, 
              border: 'none', 
              background: '#f5f5f5', 
              color: '#666',
              fontWeight: 'bold',
              fontSize: 16
            }}
          >
            驳回
          </button>
          <button 
            onClick={() => audit(true)}
            disabled={loading}
            style={{ 
              flex: 1, 
              padding: '12px', 
              borderRadius: 25, 
              border: 'none', 
              background: 'var(--primary-color)', 
              color: '#fff',
              fontWeight: 'bold',
              fontSize: 16,
              boxShadow: '0 4px 12px rgba(0, 194, 255, 0.3)'
            }}
          >
            通过
          </button>
        </div>

        {status && (
          <div style={{ marginTop: 20, padding: 12, background: '#f0f9ff', borderRadius: 8, color: 'var(--primary-color)', textAlign: 'center' }}>
            当前状态: {status}
          </div>
        )}
      </div>

      <div style={{ marginTop: 24 }}>
        <h4 style={{ color: '#666', marginBottom: 12 }}>待审核列表 (模拟)</h4>
        {[1, 2, 3].map(i => (
          <div key={i} style={{ background: '#fff', padding: 12, borderRadius: 8, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 'bold' }}>BIO-000{i+1}</div>
              <div style={{ fontSize: 12, color: '#999' }}>提交时间: 2023-10-2{i}</div>
            </div>
            <button 
              onClick={() => setBioId(`BIO-000${i+1}`)}
              style={{ padding: '6px 12px', borderRadius: 16, border: '1px solid var(--primary-color)', background: 'transparent', color: 'var(--primary-color)', fontSize: 12 }}
            >
              审核
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
