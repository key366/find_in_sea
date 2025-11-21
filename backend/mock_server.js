const express = require('express')
const app = express()
app.use(express.json())

const bios = [
  { id: 'BIO-0001', cnName: '中华鲟', enName: 'Chinese Sturgeon', taxonomy: 'Chordata/Actinopterygii/Acipenseriformes', desc: '濒危物种', imgUrl: 'https://example.com/bio1.jpg', alias: ['长江鲟'] },
  { id: 'BIO-0002', cnName: '海豚', enName: 'Dolphin', taxonomy: 'Chordata/Mammalia/Cetacea', desc: '聪明的海洋哺乳动物', imgUrl: 'https://example.com/bio2.jpg', alias: [] }
]

const fav = { 'user1': new Set(['BIO-0001']) }

app.get('/api/bio', (req, res) => {
  const page = parseInt(req.query.page||0), size = parseInt(req.query.size||20)
  const start = page*size
  res.json({ items: bios.slice(start, start+size), page, size, total: bios.length })
})

app.get('/api/bio/:id', (req, res) => {
  const b = bios.find(x=>x.id===req.params.id)
  if (!b) return res.status(404).json({ error: { code: 4040, message: 'bio not found' } })
  res.json(b)
})

app.get('/api/bio/search', (req, res) => {
  const q = (req.query.q||'')+' '
  const items = bios.filter(b => b.cnName.includes(q) || b.enName.includes(q))
  res.json({ items })
})

app.post('/api/bio/:id/favorite', (req, res) => {
  const user = req.header('x-user') || 'user1'
  const favs = fav[user] || new Set()
  if (req.body.fav) favs.add(req.params.id); else favs.delete(req.params.id)
  fav[user] = favs
  res.json({ status: 'ok' })
})

app.post('/api/recognize', (req, res) => {
  res.json({ candidates: [{ bioId: 'BIO-0001', confidence: 0.82 }, { bioId: 'BIO-0002', confidence: 0.11 }], top: { bioId: 'BIO-0001', confidence: 0.82 } })
})

app.post('/api/recognize/feedback', (req, res) => { res.json({ status: 'queued' }) })

app.get('/api/qr/:code', (req, res) => { const bioId = req.params.code === 'EXH-1001' ? 'BIO-0001' : 'BIO-0002'; res.json({ bioId, mapping: req.params.code }) })

app.post('/api/auth/login', (req, res) => {
  const { account, password } = req.body
  if (account==='admin' && password==='admin') return res.json({ token: 'JWT_ADMIN', expire: 3600 })
  if (account==='user' && password==='user') return res.json({ token: 'JWT_USER', expire: 3600 })
  res.status(401).json({ error: { code: 4001, message: 'invalid credentials' } })
})

app.get('/api/user/favorites', (req, res) => {
  const user = req.header('x-user') || 'user1'
  res.json({ items: Array.from(fav[user]||[]) })
})

app.post('/api/admin/bio/:id/audit', (req, res) => {
  const pass = req.body.pass === true
  res.json({ bioId: req.params.id, status: pass ? 'approved' : 'rejected', reason: req.body.reason||'' })
})

app.get('/api/offline/bundle', (req, res) => { res.json({ assets: ['/api/bio?page=0&size=20','/api/bio/BIO-0001','/api/bio/BIO-0002'] }) })

const port = process.env.PORT || 8080
app.listen(port, ()=>console.log(`mock backend listening ${port}`))
