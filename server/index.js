/**
 * 易换 App 参考后端
 * Node.js + Express
 *
 * 启动:  cd server && npm install && npm start   (默认 http://127.0.0.1:3000)
 *
 * 接口与 App 内 mock 保持一致:
 *   GET  /api/goods/list?categoryId=&keyword=
 *   GET  /api/goods/:id
 *   POST /api/goods            (发布)
 *   GET  /api/conversations
 *   GET  /api/messages/:convId
 *   GET  /api/user/me
 *   GET  /api/user/goods
 *   GET  /api/user/likes
 *
 * 响应统一: { code: 0, data, message }
 */

const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// ========== 内存数据(演示, 正式可用 SQLite/MySQL/MongoDB 替换) ==========
const categories = [
  { id: 1, name: '全部', icon: '🔥' },
  { id: 2, name: '手机数码', icon: '📱' },
  { id: 3, name: '服饰鞋包', icon: '👗' },
  { id: 4, name: '美妆个护', icon: '💄' },
  { id: 5, name: '图书文娱', icon: '📚' },
  { id: 6, name: '家居日用', icon: '🏠' },
  { id: 7, name: '运动户外', icon: '⚽' },
  { id: 8, name: '母婴玩具', icon: '🧸' },
  { id: 9, name: '其他', icon: '📦' }
]

const users = [
  { id: 1, nickName: '闲置君', avatar: 'https://api.dicebear.com/7.x/thumbs/png?seed=server_user_1', isRealName: true, credit: '芝麻信用 786', followers: 1560 },
  { id: 2, nickName: '数码小玩家', avatar: 'https://api.dicebear.com/7.x/thumbs/png?seed=server_user_2', isRealName: true, credit: '芝麻信用 812', followers: 3280 }
]

let seq = 100
const goods = [
  { id: 1001, title: '九成新 iPhone 15 Pro 256G 原色 国行 无拆修', desc: '自用半年, 成色很好, 电池健康 100%', price: 6999, originalPrice: 8999, images: ['https://picsum.photos/seed/iphone15s/600/600'], categoryId: 2, sellerId: 1, status: 'on_sale', location: '杭州', tag: '几乎全新', sales: 12, liked: false, likeCount: 120, viewCount: 9823, publishedAt: '2小时前', condition: '九成新' },
  { id: 1002, title: '戴森 V11 无绳吸尘器 几乎全新', desc: '买来基本没用几次, 因为搬家处理', price: 2380, originalPrice: 4290, images: ['https://picsum.photos/seed/dysons/600/600'], categoryId: 6, sellerId: 2, status: 'on_sale', location: '北京', tag: '几乎全新', sales: 3, liked: false, likeCount: 58, viewCount: 6421, publishedAt: '1天前', condition: '九五新' },
  { id: 1003, title: '小米 14 12GB+256GB 95新', desc: '小米14 官方杯灰, 女生自用', price: 3299, originalPrice: 3999, images: ['https://picsum.photos/seed/xiaomi14s/600/600'], categoryId: 2, sellerId: 1, status: 'on_sale', location: '上海', tag: '', sales: 8, liked: false, likeCount: 46, viewCount: 3210, publishedAt: '5小时前', condition: '九五新' }
]

const conversations = [
  { id: 1, userId: 2, nickName: '数码小玩家', avatar: 'https://api.dicebear.com/7.x/thumbs/png?seed=srv_digi', goodsId: 1001, lastMessage: '在的, 可以小刀一下', time: '10:32', unread: 22 }
]

const messages = [
  { id: 1, convId: 1, fromId: 2, content: '你好, 还在吗' },
  { id: 2, convId: 1, fromId: 2, content: '在的, 可以小刀一下' }
]

// ========== 工具 ==========
const ok = (res, data) => res.json({ code: 0, data, message: 'ok' })

// ========== 商品 ==========
app.get('/api/goods/list', (req, res) => {
  let list = goods.filter((g) => g.status === 'on_sale')
  const { categoryId, keyword, sellerId } = req.query
  if (categoryId && Number(categoryId) !== 1) list = list.filter((g) => g.categoryId === Number(categoryId))
  if (keyword) list = list.filter((g) => g.title.includes(keyword) || g.desc.includes(keyword))
  if (sellerId) list = list.filter((g) => g.sellerId === Number(sellerId))
  ok(res, list)
})

app.get('/api/goods/:id', (req, res) => {
  const item = goods.find((g) => g.id === Number(req.params.id))
  if (!item) return res.status(404).json({ code: 404, message: '商品不存在' })
  ok(res, item)
})

app.post('/api/goods', (req, res) => {
  const g = req.body
  const id = ++seq
  const item = { id, status: 'on_sale', sales: 0, liked: false, likeCount: 0, viewCount: 1, publishedAt: '刚刚', ...g }
  goods.unshift(item)
  ok(res, item)
})

app.get('/api/users', (req, res) => ok(res, users))

app.get('/api/conversations', (req, res) => ok(res, conversations))

app.get('/api/health', (req, res) => ok(res, { status: 'up', time: new Date().toISOString() }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log('[change-market server] running at http://127.0.0.1:' + PORT)
})
