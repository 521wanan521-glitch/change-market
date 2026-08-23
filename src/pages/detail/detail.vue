<template>
  <view class="detail-page" v-if="goods">
    <!-- 图片轮播 -->
    <swiper class="gallery" indicator-dots circular :indicator-active-color="'#ff6a00'">
      <swiper-item v-for="(img, i) in goods.images" :key="i">
        <image class="gallery-img" :src="img" mode="aspectFill" @click="preview(img)" />
      </swiper-item>
    </swiper>

    <!-- 价格与标题 -->
    <view class="head-card">
      <view class="price-row flex">
        <text class="rmb">¥</text>
        <text class="price">{{ goods.price }}</text>
        <text v-if="goods.originalPrice" class="old-price">¥{{ goods.originalPrice }}</text>
        <text class="sales">已{{ goods.sales ? '售' + goods.sales : '' }}</text>
      </view>
      <view class="title">{{ goods.title }}</view>
      <view class="tags flex">
        <text v-if="goods.condition" class="tag">{{ goods.condition }}</text>
        <text v-if="goods.tag" class="tag tag-hot">{{ goods.tag }}</text>
        <text class="loc">{{ goods.location }} · {{ goods.publishedAt }}</text>
      </view>
    </view>

    <!-- 卖家卡片 -->
    <view class="seller-card flex" @click="goUser">
      <image class="seller-avatar" :src="seller.avatar" mode="aspectFill" />
      <view class="seller-info">
        <text class="seller-nick">{{ seller.nickName }}</text>
        <text v-if="seller.credit" class="seller-credit">{{ seller.credit }}</text>
      </view>
      <view class="follow-btn">进闲鱼号</view>
    </view>

    <!-- 商品描述 -->
    <view class="desc-card">
      <text class="desc-title">宝贝详情</text>
      <text class="desc-content">{{ goods.desc || '卖家没有填写描述' }}</text>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="bar-item" @click="toggleLike">
        <text class="bar-icon" :class="{ liked: goods.liked }">❤️</text>
        <text class="bar-text">我想要</text>
      </view>
      <view class="bar-item" @click="goChat">
        <text class="bar-icon">💬</text>
        <text class="bar-text">留言</text>
      </view>
      <view class="price-btn" @click="buyNow">
        <text>{{ goods.liked ? '已想要' : '我想要' }}</text>
      </view>
      <view class="buy-btn theme-bg" @click="buyNow">立即购买</view>
    </view>
  </view>
</template>

<script>
import { getGoodsDetail } from '@/api/index'
import mockDB from '@/utils/mock'

export default {
  data() {
    return {
      goods: null,
      seller: {
        nickName: '闲置君',
        avatar: ''
      },
      likes: []
    }
  },
  onLoad(options) {
    this.goodsId = options.id
    this.fetchDetail()
  },
  methods: {
    async fetchDetail() {
      const item = await getGoodsDetail(this.goodsId)
      this.goods = item
      const seller = mockDB.users.find((u) => u.id === item.sellerId)
      if (seller) this.seller = seller
    },
    async toggleLike() {
      if (!this.goods) return
      this.goods.liked = !this.goods.liked
      this.goods.likeCount += this.goods.liked ? 1 : -1
      uni.showToast({ title: this.goods.liked ? '已标记想要' : '已取消', icon: 'none' })
    },
    preview(img) {
      uni.previewImage({
        current: img,
        urls: this.goods.images
      })
    },
    goChat() {
      const conv = {
        id: 1,
        nickName: this.seller.nickName
      }
      uni.navigateTo({
        url: '/pages/chat/chat?id=' + conv.id + '&nick=' + conv.nickName
      })
    },
    goUser() {
      uni.showToast({ title: '卖家主页(演示)', icon: 'none' })
    },
    buyNow() {
      uni.showModal({
        title: '确认购买',
        content: '该功能为演示版, 下单后请与卖家协商。(真实版接入支付)',
        confirmText: '确认下单',
        success: (res) => {
          if (res.confirm) {
            uni.showToast({ title: '下单成功(演示)', icon: 'success' })
            uni.setStorageSync('lastOrder', {
              goodsId: this.goods.id,
              total: this.goods.price
            })
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.detail-page {
  padding-bottom: 140rpx;

  .gallery {
    width: 100%;
    height: 750rpx;

    .gallery-img {
      width: 100%;
      height: 750rpx;
    }
  }

  .head-card {
    background: #fff;
    padding: 24rpx;
    margin-top: -8rpx;
    border-radius: 24rpx 24rpx 0 0;

    .price-row {
      .rmb {
        font-size: 40rpx;
        color: #ff3b30;
        font-weight: 700;
      }
      .price {
        font-size: 64rpx;
        color: #ff3b30;
        font-weight: 800;
        font-family: 'DIN Alternate', 'Helvetica Neue', sans-serif;
      }
      .old-price {
        font-size: 26rpx;
        color: #bbb;
        text-decoration: line-through;
        margin-left: 12rpx;
      }
      .sales {
        font-size: 24rpx;
        color: #999;
        margin-left: auto;
      }
    }

    .title {
      font-size: 32rpx;
      font-weight: 600;
      margin-top: 14rpx;
      line-height: 1.5;
    }

    .tags {
      margin-top: 12rpx;
      flex-wrap: wrap;
      gap: 12rpx;

      .tag {
        font-size: 22rpx;
        color: #999;
        background: #f5f5f5;
        border-radius: 6rpx;
        padding: 2rpx 12rpx;
      }
      .tag-hot {
        color: #ff6a00;
        background: #fff3e8;
      }
      .loc {
        font-size: 24rpx;
        color: #999;
        margin-left: auto;
      }
    }
  }

  .seller-card {
    background: #fff;
    padding: 24rpx;
    margin-top: 16rpx;
    border-radius: 20rpx;
    box-shadow: 0 2rpx 12rpx rgba(31, 35, 41, 0.04);

    .seller-avatar {
      width: 88rpx;
      height: 88rpx;
      border-radius: 12rpx;
      margin-right: 20rpx;
      background: #f0f0f0;
    }
    .seller-info {
      flex: 1;
      display: flex;
      flex-direction: column;

      .seller-nick {
        font-size: 30rpx;
        font-weight: 600;
      }
      .seller-credit {
        font-size: 24rpx;
        color: #999;
        margin-top: 6rpx;
      }
    }
    .follow-btn {
      font-size: 26rpx;
      color: #ff6a00;
      border: 1px solid #ffd9bd;
      background: #fff8f0;
      padding: 10rpx 28rpx;
      border-radius: 30rpx;
    }
  }

  .desc-card {
    background: #fff;
    padding: 24rpx;
    margin-top: 16rpx;
    border-radius: 20rpx;
    box-shadow: 0 2rpx 12rpx rgba(31, 35, 41, 0.04);

    .desc-title {
      font-size: 30rpx;
      font-weight: 600;
      display: block;
      margin-bottom: 16rpx;
    }
    .desc-content {
      font-size: 28rpx;
      color: #555;
      line-height: 1.7;
    }
  }

  .bottom-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    background: #fff;
    border-top: 1px solid #efefef;
    display: flex;
    align-items: center;
    padding: 16rpx 24rpx;
    padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
    z-index: 99;

    .bar-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-right: 30rpx;
      width: 88rpx;

      .bar-icon {
        font-size: 40rpx;
      }
      .bar-text {
        font-size: 22rpx;
        color: #666;
        margin-top: 4rpx;
      }
    }

    .price-btn {
      margin-left: auto;
      font-size: 30rpx;
      font-weight: 600;
      color: #ff6a00;
      background: #fff3e8;
      border-radius: 40rpx;
      padding: 16rpx 40rpx;
      margin-right: 16rpx;
    }
    .buy-btn {
      color: #fff;
      border-radius: 40rpx;
      padding: 16rpx 52rpx;
      font-size: 30rpx;
      font-weight: 600;
      background: linear-gradient(90deg, #ff6a00, #ff8a3d);
      box-shadow: 0 6rpx 16rpx rgba(255, 106, 0, 0.3);
    }
  }
}
</style>
