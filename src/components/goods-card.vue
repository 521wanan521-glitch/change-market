<template>
  <view class="goods-card" @click="goDetail">
    <image class="goods-img" :src="goods.images && goods.images[0]" mode="aspectFill" lazy-load />
    <view class="goods-info">
      <view class="goods-title text-2lines">{{ goods.title }}</view>
      <view class="goods-tags">
        <text v-if="goods.condition" class="tag">{{ goods.condition }}</text>
        <text v-if="goods.tag" class="tag tag-hot">{{ goods.tag }}</text>
        <text class="tag tag-small">{{ goods.location }}</text>
      </view>
      <view class="goods-bottom flex-between">
        <view class="price-box">
          <text class="rmb">¥</text>
          <text class="price">{{ goods.price }}</text>
          <text v-if="goods.originalPrice" class="old-price">¥{{ goods.originalPrice }}</text>
        </view>
        <view class="likes flex">
          <text class="like-icon">♥</text>
          <text class="like-count">{{ goods.likeCount }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'GoodsCard',
  props: {
    goods: {
      type: Object,
      required: true
    }
  },
  methods: {
    goDetail() {
      uni.navigateTo({
        url: '/pages/detail/detail?id=' + this.goods.id
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.goods-card {
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  margin-bottom: 20rpx;

  .goods-img {
    width: 100%;
    height: 340rpx;
    background: #f0f0f0;
    display: block;
  }

  .goods-info {
    padding: 16rpx 20rpx 20rpx;

    .goods-title {
      font-size: 28rpx;
      color: #222;
      line-height: 1.4;
      height: 76rpx;
    }

    .goods-tags {
      display: flex;
      flex-wrap: wrap;
      margin-top: 10rpx;
      gap: 8rpx;

      .tag {
        font-size: 20rpx;
        color: #999;
        background: #f5f5f5;
        border-radius: 6rpx;
        padding: 2rpx 10rpx;
      }
      .tag-hot {
        color: #ff6a00;
        background: #fff3e8;
      }
    }

    .goods-bottom {
      margin-top: 12rpx;

      .price-box {
        display: flex;
        align-items: baseline;
        .rmb {
          font-size: 28rpx;
          color: #ff4400;
          font-weight: 600;
        }
        .price {
          font-size: 40rpx;
          color: #ff4400;
          font-weight: 700;
          font-family: 'DIN Alternate', sans-serif;
        }
        .old-price {
          font-size: 22rpx;
          color: #bbb;
          text-decoration: line-through;
          margin-left: 10rpx;
        }
      }

      .likes {
        .like-icon {
          font-size: 24rpx;
          color: #bbb;
          margin-right: 4rpx;
        }
        .like-count {
          font-size: 22rpx;
          color: #999;
        }
      }
    }
  }
}
</style>
