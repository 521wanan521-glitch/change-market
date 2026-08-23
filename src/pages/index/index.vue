<template>
  <view class="home">
    <!-- 顶部搜索栏 -->
    <view class="search-bar">
      <view class="search-input" @click="goSearch">
        <text class="search-icon">🔍</text>
        <text class="search-placeholder">搜索闲置好物</text>
      </view>
    </view>

    <!-- 分类横滑 -->
    <scroll-view class="cate-scroll" scroll-x :show-scrollbar="false">
      <view class="cate-list">
        <view
          v-for="c in categories"
          :key="c.id"
          class="cate-item"
          :class="{ active: currentCate === c.id }"
          @click="switchCate(c.id)"
        >
          <view class="cate-icon"><text>{{ c.icon }}</text></view>
          <text class="cate-name">{{ c.name }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- 商品双列瀑布流 -->
    <view class="goods-list">
      <view v-for="g in goodsList" :key="g.id" class="goods-item">
        <goods-card :goods="g" />
      </view>
    </view>
    <view v-if="!goodsList.length" class="empty">
      <text class="empty-icon">🛒</text>
      <text class="empty-text">暂无相关闲置, 去看看别的吧</text>
    </view>
  </view>
</template>

<script>
import { getGoodsList } from '@/api/index'

export default {
  data() {
    return {
      categories: [
        { id: 1, name: '推荐', icon: '🔥' },
        { id: 2, name: '手机数码', icon: '📱' },
        { id: 3, name: '服饰鞋包', icon: '👗' },
        { id: 4, name: '美妆个护', icon: '💄' },
        { id: 5, name: '图书文娱', icon: '📚' },
        { id: 6, name: '家居日用', icon: '🏠' },
        { id: 7, name: '运动户外', icon: '⚽' },
        { id: 8, name: '母婴玩具', icon: '🧸' },
        { id: 9, name: '其他', icon: '📦' }
      ],
      currentCate: 1,
      goodsList: [],
      loading: false
    }
  },
  onLoad() {
    this.fetchGoods()
  },
  onShow() {
    this.fetchGoods()
  },
  onPullDownRefresh() {
    this.fetchGoods(() => {
      uni.stopPullDownRefresh()
    })
  },
  onReachBottom() {
    this.loadMore()
  },
  methods: {
    async fetchGoods(cb) {
      this.loading = true
      try {
        const list = await getGoodsList({ categoryId: this.currentCate })
        this.goodsList = list
      } finally {
        this.loading = false
        if (cb) cb()
      }
    },
    switchCate(id) {
      if (id === this.currentCate) return
      this.currentCate = id
      this.fetchGoods()
    },
    loadMore() {
      if (this.loading) return
      this.fetchGoods()
    },
    goSearch() {
      uni.navigateTo({ url: '/pages/search/search' })
    }
  }
}
</script>

<style lang="scss" scoped>
.home {
  min-height: 100vh;

  .search-bar {
    position: sticky;
    top: 0;
    z-index: 20;
    padding: 16rpx 24rpx;
    background: linear-gradient(135deg, #ff6a00, #ff8a3d);

    .search-input {
      display: flex;
      align-items: center;
      background: #fff;
      border-radius: 34rpx;
      padding: 14rpx 28rpx;
      box-shadow: 0 4rpx 14rpx rgba(255, 106, 0, 0.18);

      .search-icon {
        font-size: 28rpx;
        margin-right: 12rpx;
      }
      .search-placeholder {
        font-size: 28rpx;
        color: #a8abb2;
      }
    }
  }

  .cate-scroll {
    background: #fff;
    white-space: nowrap;
    width: 100%;
    padding-bottom: 8rpx;

    .cate-list {
      display: inline-flex;
      padding: 20rpx 20rpx 12rpx;

      .cate-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 120rpx;
        margin-right: 16rpx;

        .cate-icon {
          width: 92rpx;
          height: 92rpx;
          border-radius: 50%;
          background: #f5f6f8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 42rpx;
          transition: all 0.2s;
        }
        .cate-name {
          font-size: 22rpx;
          color: #606266;
          margin-top: 10rpx;
        }
        &.active .cate-icon {
          background: #fff0e4;
          box-shadow: inset 0 0 0 2rpx #ff6a00;
        }
        &.active .cate-name {
          color: #ff6a00;
          font-weight: 600;
        }
      }
    }
  }

  .goods-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    padding: 20rpx 24rpx 140rpx;

    .goods-item {
      width: calc(50% - 10rpx);
      margin-bottom: 20rpx;
    }
  }

  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 120rpx;

    .empty-icon {
      font-size: 120rpx;
    }
    .empty-text {
      color: #a8abb2;
      font-size: 28rpx;
      margin-top: 20rpx;
    }
  }
}
</style>
