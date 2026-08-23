/**
 * 易换 App 后端
 * Node.js + Express + JSON 文件持久化 + 简单登录鉴权
 *
 * 启动:  cd server && npm install && npm start   (默认 http://127.0.0.1:3000)
 *
 * 认证接口:
 *   POST /api/auth/register   { username, password, nickName? }
 *   POST /api/auth/login      { username, password }  -> { token, user }
 * 业务接口(需登录, header 带 Authorization: Bearer <token>):
 *   GET  /api/goods/list?categoryId=&keyword=&sellerId=
 *   GET  /api/goods/:id
 *   POST /api/goods            (发布)
 *   GET  /api/conversations
 *   GET  /api/messages/:convId
 *   POST /api/messages         (发送)
 *   GET  /api/user/me
 *   GET  /api/user/goods
 *   GET  /api/user/likes
 *   GET  /api/user/comments
 *   GET  /api/user/footprints
 *   GET  /api/health           (无需登录)
 *
 * 响应统一: { code: 0, data, message }
 */

const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const multer = require('multer')

const app = express()
app.use(cors())
app.use(express.json())

const DATA_FILE = path.join(__dirname, 'data.json')

// 图片上传目录
const UPLOAD_DIR = path.join(__dirname, 'uploads')
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true })
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg'
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1e9) + ext)
  }
})
const upload = multer({ storage })

const avatar = (seed) =>
  `https://api.dicebear.com/7.x/thumbs/png?seed=${encodeURIComponent(seed)}`

// ========== 可变数据（持久化到 data.json） ==========
let db = {
  seq: 100,
  users: [
    { id: 1, username: 'xianzhi', password: hashInit('123456'), nickName: '闲置君', avatar: avatar('xianzhi'), isRealName: true, credit: '芝麻信用 786', followers: 1560 },
    { id: 2, username: 'digi', password: hashInit('123456'), nickName: '数码小玩家', avatar: avatar('digi'), isRealName: true, credit: '芝麻信用 812', followers: 3280 }
  ],
  goods: [
    { id: 1001, title: '九成新 iPhone 15 Pro 256G 原色 国行 无拆修', desc: '自用半年, 成色很好, 电池健康 100%', price: 6999, originalPrice: 8999, images: ['https://picsum.photos/seed/iphone15s/600/600'], categoryId: 2, sellerId: 1, status: 'on_sale', location: '杭州', tag: '几乎全新', sales: 12, liked: false, likeCount: 120, viewCount: 9823, publishedAt: '2小时前', condition: '九成新' },
    { id: 1002, title: '戴森 V11 无绳吸尘器 几乎全新', desc: '买来基本没用几次, 因为搬家处理', price: 2380, originalPrice: 4290, images: ['https://picsum.photos/seed/dysons/600/600'], categoryId: 6, sellerId: 2, status: 'on_sale', location: '北京', tag: '几乎全新', sales: 3, liked: false, likeCount: 58, viewCount: 6421, publishedAt: '1天前', condition: '九五新' },
    { id: 1003, title: '小米 14 12GB+256GB 95新', desc: '小米14 官方杯灰, 女生自用', price: 3299, originalPrice: 3999, images: ['https://picsum.photos/seed/xiaomi14s/600/600'], categoryId: 2, sellerId: 1, status: 'on_sale', location: '上海', tag: '', sales: 8, liked: false, likeCount: 46, viewCount: 3210, publishedAt: '5小时前', condition: '九五新' }
  ],
  conversations: [
    { id: 1, userId: 2, nickName: '数码小玩家', avatar: avatar('digi'), goodsId: 1001, lastMessage: '在的, 可以小刀一下', time: '10:32', unread: 22 }
  ],
  messages: [
    { id: 1, convId: 1, fromId: 2, toId: 1, content: '你好, 还在吗', time: '10:00' },
    { id: 2, convId: 1, fromId: 1, toId: 2, content: '在的, 可以小刀一下', time: '10:02' },
    { id: 3, convId: 1, fromId: 2, toId: 1, content: '价格可以再优惠一些吗? 我诚心要', time: '10:08' }
  ],
  likedGoods: [1003],
  comments: [
    { id: 1, user: '数码小玩家', avatar: avatar('digi'), rate: 5, content: '卖家很爽快, 东西和描述一致, 好评!', time: '2天前' }
  ],
  footprints: []
}

// 用密码哈希初始化种子用户密码（避免明文）
function hashInit(pwd) {
  return crypto.createHash('sha256').update(pwd).digest('hex')
}

// ========== 持久化 ==========
function load() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const saved = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
      db = { ...db, ...saved }
      console.log('[server] 已加载持久化数据')
    }
  } catch (e) {
    console.error('[server] 加载数据失败，使用默认数据:', e.message)
  }
}

function save() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2))
  } catch (e) {
    console.error('[server] 保存数据失败:', e.message)
  }
}

if (db.footprints.length === 0) {
  db.footprints = db.goods.slice(0, 3)
}

// ========== 认证 ==========
const tokens = new Map() // token -> userId

function hashPwd(pwd) {
  return crypto.createHash('sha256').update(String(pwd)).digest('hex')
}

function safeUser(u) {
  return {
    id: u.id, username: u.username, nickName: u.nickName, avatar: u.avatar,
    isRealName: u.isRealName, credit: u.credit, followers: u.followers
  }
}

function auth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '') || req.headers.token
  const userId = token && tokens.get(token)
  if (!userId) return res.status(401).json({ code: 401, message: '未登录或登录已过期' })
  req.userId = userId
  next()
}

const ok = (res, data) => res.json({ code: 0, data, message: 'ok' })

app.post('/api/auth/register', (req, res) => {
  const { username, password, nickName } = req.body || {}
  if (!username || !password) return res.status(400).json({ code: 400, message: '用户名和密码必填' })
  if (db.users.find((u) => u.username === username)) return res.status(400).json({ code: 400, message: '用户名已存在' })
  const id = db.users.length ? Math.max(...db.users.map((u) => u.id)) + 1 : 1
  const user = {
    id, username, password: hashPwd(password), nickName: nickName || username,
    avatar: avatar(username), isRealName: false, credit: '', followers: 0
  }
  db.users.push(user)
  save()
  const token = crypto.randomUUID()
  tokens.set(token, id)
  ok(res, { token, user: safeUser(user) })
})

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {}
  const user = db.users.find((u) => u.username === username && u.password === hashPwd(password))
  if (!user) return res.status(401).json({ code: 401, message: '用户名或密码错误' })
  const token = crypto.randomUUID()
  tokens.set(token, user.id)
  ok(res, { token, user: safeUser(user) })
})

// ========== 商品 ==========
app.get('/api/goods/list', (req, res) => {
  let list = db.goods.filter((g) => g.status === 'on_sale')
  const { categoryId, keyword, sellerId } = req.query
  if (categoryId && Number(categoryId) !== 1) list = list.filter((g) => g.categoryId === Number(categoryId))
  if (keyword) list = list.filter((g) => g.title.includes(keyword) || g.desc.includes(keyword))
  if (sellerId) list = list.filter((g) => g.sellerId === Number(sellerId))
  ok(res, list)
})

app.get('/api/goods/:id', (req, res) => {
  const item = db.goods.find((g) => g.id === Number(req.params.id))
  if (!item) return res.status(404).json({ code: 404, message: '商品不存在' })
  ok(res, item)
})

app.post('/api/goods', auth, (req, res) => {
  const g = req.body
  const id = ++db.seq
  const item = { id, status: 'on_sale', sales: 0, liked: false, likeCount: 0, viewCount: 1, publishedAt: '刚刚', sellerId: req.userId, ...g }
  db.goods.unshift(item)
  save()
  ok(res, item)
})

// ========== 会话 / 消息 ==========
app.get('/api/conversations', (req, res) => ok(res, db.conversations))

app.get('/api/messages/:convId', (req, res) => {
  const list = db.messages.filter((m) => m.convId === Number(req.params.convId))
  ok(res, list)
})

app.post('/api/messages', auth, (req, res) => {
  const { convId, content, to = 2 } = req.body
  const msg = { id: Date.now(), convId: Number(convId), fromId: req.userId, toId: to, content, time: '刚刚', type: 'text' }
  db.messages.push(msg)
  const conv = db.conversations.find((c) => c.id === Number(convId))
  if (conv) { conv.lastMessage = content; conv.time = '刚刚' }
  save()
  // 模拟对方自动回复（demo：无真实在线用户）
  setTimeout(() => {
    const reply = { id: Date.now() + 1, convId: Number(convId), fromId: to, toId: req.userId, content: '收到, 我们再看看～', time: '刚刚', type: 'text' }
    db.messages.push(reply)
    if (conv) { conv.lastMessage = reply.content; conv.time = '刚刚' }
    save()
  }, 1200)
  ok(res, msg)
})

// ========== 用户 ==========
app.get('/api/user/me', auth, (req, res) => {
  const user = db.users.find((u) => u.id === req.userId)
  ok(res, user ? safeUser(user) : null)
})

app.get('/api/user/goods', auth, (req, res) => ok(res, db.goods.filter((g) => g.sellerId === req.userId)))

app.get('/api/user/likes', auth, (req, res) => ok(res, db.goods.filter((g) => db.likedGoods.includes(g.id))))

app.get('/api/user/comments', (req, res) => ok(res, db.comments))

app.get('/api/user/footprints', (req, res) => ok(res, db.footprints))

// ========== 图片上传 ==========
app.use('/uploads', express.static(UPLOAD_DIR))

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ code: 400, message: '未收到文件' })
  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
  ok(res, { url })
})

app.get('/api/health', (req, res) => ok(res, { status: 'up', time: new Date().toISOString() }))

load()

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log('[change-market server] running at http://127.0.0.1:' + PORT)
})
