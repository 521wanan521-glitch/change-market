<template>
  <view class="goods-card" @click="goDetail">
    <view class="img-wrap">
      <image class="goods-img" :src="goods.images && goods.images[0]" mode="aspectFill" lazy-load />
      <text v-if="goods.tag" class="corner-tag">{{ goods.tag }}</text>
    </view>
    <view class="goods-info">
      <view class="goods-title text-2lines">{{ goods.title }}</view>
      <view class="goods-tags">
        <text v-if="goods.condition" class="tag">{{ goods.condition }}</text>
        <text class="tag tag-loc">{{ goods.location }}</text>
      </view>
      <view class="goods-bottom flex-between">
        <view class="price-box">
          <text class="rmb">¥</text>
          <text class="price">{{ goods.price }}</text>
          <text v-if="goods.originalPrice" class="old-price">¥{{ goods.originalPrice }}</text>
        </view>
        <view class="likes">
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
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(31, 35, 41, 0.05);

  .img-wrap {
    position: relative;

    .goods-img {
      width: 100%;
      aspect-ratio: 1 / 1;
      display: block;
      background: #f0f1f3;
    }

    .corner-tag {
      position: absolute;
      top: 0;
      left: 0;
      font-size: 20rpx;
      color: #fff;
      background: linear-gradient(90deg, #ff6a00, #ff8a3d);
      padding: 4rpx 14rpx;
      border-radius: 0 0 14rpx 0;
    }
  }

  .goods-info {
    padding: 16rpx 18rpx 18rpx;

    .goods-title {
      font-size: 26rpx;
      color: #1f2329;
      line-height: 1.42;
      min-height: 74rpx;
    }

    .goods-tags {
      display: flex;
      flex-wrap: wrap;
      margin-top: 10rpx;
      gap: 8rpx;

      .tag {
        font-size: 20rpx;
        color: #909399;
        background: #f5f6f8;
        border-radius: 6rpx;
        padding: 2rpx 10rpx;
      }
      .tag-loc {
        color: #a8abb2;
        background: transparent;
        padding-left: 0;
      }
    }

    .goods-bottom {
      margin-top: 14rpx;

      .price-box {
        display: flex;
        align-items: baseline;
        min-width: 0;

        .rmb {
          font-size: 24rpx;
          color: #ff3b30;
          font-weight: 700;
        }
        .price {
          font-size: 36rpx;
          color: #ff3b30;
          font-weight: 800;
          font-family: 'DIN Alternate', 'Helvetica Neue', sans-serif;
        }
        .old-price {
          font-size: 20rpx;
          color: #c0c4cc;
          text-decoration: line-through;
          margin-left: 8rpx;
        }
      }

      .likes {
        display: flex;
        align-items: center;
        flex-shrink: 0;

        .like-icon {
          font-size: 22rpx;
          color: #c0c4cc;
          margin-right: 4rpx;
        }
        .like-count {
          font-size: 20rpx;
          color: #a8abb2;
        }
      }
    }
  }
}
</style>
