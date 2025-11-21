import React from 'react'
import { login } from '../api/auth'

export const Login: React.FC = () => {
  const [mode, setMode] = React.useState<'select' | 'form'>('select')
  const [role, setRole] = React.useState<'user' | 'admin'>('user')
  const [account, setAccount] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [msg, setMsg] = React.useState('')

  const handleLogin = async () => {
    try {
      await login(account, password)
      setMsg('登录成功')
      // Redirect or update state
      window.location.href = '/'
    } catch {
      setMsg('登录失败，请检查账号密码')
    }
  }

  if (mode === 'select') {
    return (
      <div className="login-page" style={{ 
        background: 'linear-gradient(180deg, #4facfe 0%, #00f2fe 100%)', // Underwater gradient
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative bubbles/overlay could go here */}
        
        <div style={{ 
          fontSize: '48px', 
          lineHeight: '1.2', 
          color: '#fff', 
          fontFamily: 'PingFang SC, sans-serif',
          fontWeight: 'bold',
          marginBottom: '8px',
          textShadow: '0 2px 4px rgba(0,0,0,0.2)'
        }}>潮间志</div>
        <div style={{ 
          fontSize: '24px', 
          lineHeight: '1.5', 
          color: '#fff', 
          fontFamily: 'PingFang SC, sans-serif',
          marginBottom: '80px',
          letterSpacing: '4px',
          textShadow: '0 2px 4px rgba(0,0,0,0.2)'
        }}>寻梦海洋</div>
        
        <div style={{ width: '100%', maxWidth: 280, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <button 
            onClick={() => { setRole('user'); setMode('form'); }}
            style={{
              width: '100%',
              height: '50px',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '8px',
              fontSize: '18px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>⚡</span> 游客登录
          </button>
          <button 
            onClick={() => { setRole('admin'); setMode('form'); }}
            style={{
              width: '100%',
              height: '50px',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '8px',
              fontSize: '18px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>⚡</span> 管理员登录
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="login-page" style={{ 
      background: '#fff', 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px',
      color: '#333' 
    }}>
      <div style={{ width: '100%', maxWidth: 300 }}>
        <h2 style={{ 
          marginBottom: 32, 
          textAlign: 'center',
          fontSize: '28px',
          color: '#101010',
          fontWeight: 'normal'
        }}>
          {role === 'admin' ? '管理员登录' : '游客登录'}
        </h2>
        
        <div style={{ marginBottom: 16 }}>
          <input 
            value={account} 
            onChange={e=>setAccount(e.target.value)} 
            placeholder='请输入账号'
            style={{ 
              width: '100%', 
              padding: '12px', 
              borderRadius: '8px', 
              border: '1px solid #ddd', 
              background: '#f9f9f9',
              fontSize: '16px'
            }}
          />
        </div>
        
        <div style={{ marginBottom: 24 }}>
          <input 
            type='password' 
            value={password} 
            onChange={e=>setPassword(e.target.value)} 
            placeholder='请输入密码'
            style={{ 
              width: '100%', 
              padding: '12px', 
              borderRadius: '8px', 
              border: '1px solid #ddd', 
              background: '#f9f9f9',
              fontSize: '16px'
            }}
          />
        </div>

        <button 
          className="login-btn" 
          style={{ 
            width: '100%',
            height: '50px',
            background: '#4095E5',
            color: '#fff',
            border: 'none',
            borderRadius: '25px',
            fontSize: '20px',
            cursor: 'pointer',
            marginBottom: '16px'
          }}
          onClick={handleLogin}
        >
          登录
        </button>
        
        <div style={{ textAlign: 'center', color: 'red', fontSize: 14, height: '20px' }}>{msg}</div>
        
        <div style={{ textAlign: 'center', marginTop: 16, color: '#999', fontSize: 14, cursor: 'pointer' }} onClick={() => setMode('select')}>
          返回选择身份
        </div>
      </div>
    </div>
  )
}
