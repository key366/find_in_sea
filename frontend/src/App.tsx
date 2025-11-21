import React, { useEffect } from 'react'
import { Home } from './pages/Home'
import { BioDetail } from './pages/BioDetail'
import { Login } from './pages/Login'
import { Recognize } from './pages/Recognize'
import { QRScan } from './pages/QRScan'
import { Favorites } from './pages/Favorites'
import { AdminAudit } from './pages/AdminAudit'
import { useOfflinePrefetch } from './hooks/useOfflinePrefetch'

export const App: React.FC = () => {
  useOfflinePrefetch()
  const [route, setRoute] = React.useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const navigate = (path: string) => { history.pushState({}, '', path); setRoute(path) }

  const isLoginPage = route === '/login'
  const isRecognizePage = route === '/recognize'

  return (
    <div className="app-container" style={{ paddingBottom: isLoginPage ? 0 : '60px' }}>
      {route === '/' && <Home navigate={navigate} />}
      {route.startsWith('/bio/') && <BioDetail id={route.split('/').pop()!} />}
      {route === '/login' && <Login />}
      {route === '/recognize' && <Recognize />}
      {route === '/scan' && <QRScan navigate={navigate} />}
      {route === '/favorites' && <Favorites />}
      {route === '/admin/audit' && <AdminAudit />}

      {!isLoginPage && (
        <div style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60px',
          background: '#fff',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
          zIndex: 1000,
          maxWidth: '480px',
          margin: '0 auto'
        }}>
          <div onClick={() => navigate('/')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: route === '/' ? '#4095E5' : '#999', cursor: 'pointer' }}>
            <span style={{ fontSize: '20px' }}>🏠</span>
            <span style={{ fontSize: '12px' }}>主页</span>
          </div>
          <div onClick={() => navigate('/recognize')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: route === '/recognize' ? '#4095E5' : '#999', cursor: 'pointer' }}>
            <span style={{ fontSize: '20px' }}>📷</span>
            <span style={{ fontSize: '12px' }}>识别</span>
          </div>
          <div onClick={() => navigate('/favorites')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: route === '/favorites' ? '#4095E5' : '#999', cursor: 'pointer' }}>
            <span style={{ fontSize: '20px' }}>🧭</span>
            <span style={{ fontSize: '12px' }}>内容</span>
          </div>
          <div onClick={() => navigate('/login')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: route === '/login' ? '#4095E5' : '#999', cursor: 'pointer' }}>
            <span style={{ fontSize: '20px' }}>👤</span>
            <span style={{ fontSize: '12px' }}>我的</span>
          </div>
        </div>
      )}
    </div>
  )
}
