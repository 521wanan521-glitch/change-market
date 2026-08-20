/**
 * mock 数据层
 * 模拟真实后端 REST 接口, 无需网络即可运行 App。
 * 结构上对应 server/ 里的真实实现, 方便切换。
 *
 * 图片使用稳定的在线占位图, 便于在真机/预览上展示。
 */

// 稳定的商品占位图片(彩色编号卡, 无需外网真实图片资源)
const img = (seed, w = 500, h = 500, bg = 'ff6a00', fg = 'ffffff') =>
  `https://dummyimage.com/${w}x${h}/${bg}/${fg}.png?text=${encodeURIComponent(seed)}`

// 用户头像(用 ui-avatars 生成稳定头像)
const avatar = (name, bg = 'ff6a00') =>
  `https://api.dicebear.com/7.x/thumbs/png?seed=${encodeURIComponent(name)}&background=${bg}`

// ============ 分类 ============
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

// ============ 用户 ============
const users = [
  {
    id: 1,
    nickName: '闲置君',
    avatar: avatar('xianzhi_jun'),
    isRealName: true,
    credit: '芝麻信用 786',
    followers: 1560
  },
  {
    id: 2,
    nickName: '数码小玩家',
    avatar: avatar('digi_geek'),
    isRealName: true,
    credit: '芝麻信用 812',
    followers: 3280
  },
  {
    id: 3,
    nickName: '爱美的小葵',
    avatar: avatar('aimei_kui'),
    isRealName: true,
    credit: '芝麻信用 763',
    followers: 890
  },
  {
    id: 4,
    nickName: '图书管理员',
    avatar: avatar('book_admin'),
    isRealName: false,
    credit: '',
    followers: 430
  },
  {
    id: 5,
    nickName: '运动达人',
    avatar: avatar('sport_fan'),
    isRealName: true,
    credit: '芝麻信用 771',
    followers: 2104
  }
]

// ============ 商品 ============
const goods = [
  {
    id: 1001,
    title: '九成新 iPhone 15 Pro 256G 原色 国行 无拆修',
    desc: '自用半年, 成色很好, 电池健康 100%, 无拆无修, 全原装。送壳膜盒全送, 无暗病。',
    price: 6999,
    originalPrice: 8999,
    images: ['https://picsum.photos/seed/iphone15/600/600'],
    categoryId: 1,
    sellerId: 1,
    status: 'on_sale', // on_sale / sold / off
    location: '杭州',
    tag: '几乎全新',
    sales: 12,
    liked: false,
    likeCount: 120,
    viewCount: 9823,
    publishedAt: '2小时前',
    condition: '九成新'
  },
  {
    id: 1002,
    title: '小米 14 12GB+256GB 雪山粉 95新 配件齐全',
    desc: '小米14 官方杯灰, 女生自用, 带原装盒子充电器, 几乎没有划痕。',
    price: 3299,
    originalPrice: 3999,
    images: ['https://picsum.photos/seed/xiaomi14/600/600'],
    categoryId: 1,
    sellerId: 3,
    status: 'on_sale',
    location: '上海',
    tag: '',
    sales: 8,
    liked: false,
    likeCount: 46,
    viewCount: 3210,
    publishedAt: '5小时前',
    condition: '九五新'
  },
  {
    id: 1003,
    title: '戴森 V11 无绳吸尘器 家用 威力大 几乎全新',
    desc: '买来基本没用几次, 因为搬家处理。所有刷头配件都在, 电池续航好。',
    price: 2380,
    originalPrice: 4290,
    images: ['https://picsum.photos/seed/dyson/600/600'],
    categoryId: 5,
    sellerId: 2,
    status: 'on_sale',
    location: '北京',
    tag: '几乎全新',
    sales: 3,
    liked: false,
    likeCount: 58,
    viewCount: 6421,
    publishedAt: '1天前',
    condition: '九五新'
  },
  {
    id: 1004,
    title: 'Kindle Paperwhite 4 32G 日版 泡面盖神器',
    desc: '自用 Kindle Paperwhite 4, 看电子书绝佳, 吃灰出了。屏幕无划痕。',
    price: 560,
    originalPrice: 998,
    images: ['https://picsum.photos/seed/kindle/600/600'],
    categoryId: 6,
    sellerId: 4,
    status: 'on_sale',
    location: '广州',
    tag: '',
    sales: 21,
    liked: false,
    likeCount: 37,
    viewCount: 4360,
    publishedAt: '2天前',
    condition: '九成新'
  },
  {
    id: 1005,
    title: 'Nike 飞马 38 跑步鞋 42.5码 全新未穿',
    desc: '尺码买小了, 全新未穿, 可退可换。吊牌还在。',
    price: 480,
    originalPrice: 899,
    images: ['https://picsum.photos/seed/nike/600/600'],
    categoryId: 8,
    sellerId: 5,
    status: 'on_sale',
    location: '深圳',
    tag: '全新',
    sales: 5,
    liked: false,
    likeCount: 29,
    viewCount: 2380,
    publishedAt: '3天前',
    condition: '全新'
  },
  {
    id: 1006,
    title: '富士 X-T4 微单相机 机身 一手自用 快门 1.2w',
    desc: '富士 X-T4 一手自用, 快门 1.2 万, 成色很好, 箱说齐全。',
    price: 7499,
    originalPrice: 10800,
    images: ['https://picsum.photos/seed/fuji/600/600'],
    categoryId: 2,
    sellerId: 2,
    status: 'on_sale',
    location: '北京',
    tag: '',
    sales: 2,
    liked: false,
    likeCount: 89,
    viewCount: 5210,
    publishedAt: '4天前',
    condition: '九成新'
  },
  {
    id: 1007,
    title: '雅诗兰黛 小棕瓶精华 50ml 免税版 全新带盒',
    desc: '囤货多了一支, 全新未拆塑封, 免税店购入, 有票据。',
    price: 598,
    originalPrice: 880,
    images: ['https://picsum.photos/seed/lancome/600/600'],
    categoryId: 7,
    sellerId: 3,
    status: 'on_sale',
    location: '杭州',
    tag: '全新',
    sales: 15,
    liked: false,
    likeCount: 52,
    viewCount: 4890,
    publishedAt: '5天前',
    condition: '全新'
  },
  {
    id: 1008,
    title: '宜家 书桌 1.2米 带抽屉 自提',
    desc: '宜家书桌, 使用两年, 成色正常使用痕迹, 需要自提, 同城。',
    price: 180,
    originalPrice: 599,
    images: ['https://picsum.photos/seed/desk/600/600'],
    categoryId: 5,
    sellerId: 1,
    status: 'on_sale',
    location: '上海',
    tag: '',
    sales: 1,
    liked: false,
    likeCount: 12,
    viewCount: 1530,
    publishedAt: '6天前',
    condition: '有使用痕迹'
  }
]

// ============ 会话 ============
const conversations = [
  {
    id: 1,
    userId: 3,
    nickName: '爱美的小葵',
    avatar: users.find((u) => u.id === 3).avatar,
    lastMessage: '好的, 那这个我就拍下啦',
    time: '13:24',
    unread: 2,
    goodsId: 1002,
    goodsTitle: '小米 14 12GB+256GB 雪山粉 95新 配件齐全'
  },
  {
    id: 2,
    userId: 4,
    nickName: '图书管理员',
    avatar: users.find((u) => u.id === 4).avatar,
    lastMessage: 'Kindle 这个版本支持中文吗?',
    time: '昨天',
    unread: 0,
    goodsId: 1004,
    goodsTitle: 'Kindle Paperwhite 4 32G 日版 泡面盖神器'
  }
]

// ============ 我发布 -> 模拟"我的"页面 ============
const myGoods = [goods[0], goods[7]]

let sequence = 100
let myPublished = [...myGoods]

const mockDB = {
  users,
  goods,
  conversations,
  myPublished,
  sequence,
  likedGoods: [1004, 1007],
  orders: []
}

export default mockDB

/**
 * 从 storage 恢复可持久化的部分
 */
export function loadMockDB() {
  const saved = uni.getStorageSync('mockDB')
  if (saved) {
    try {
      const db = JSON.parse(saved)
      return { ...mockDB, ...db }
    } catch (e) {
      return mockDB
    }
  }
  return mockDB
}
