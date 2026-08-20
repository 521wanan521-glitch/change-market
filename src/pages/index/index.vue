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
          <text class="cate-icon">{{ c.icon }}</text>
          <text class="cate-name">{{ c.name }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- 商品列表 -->
    <view class="goods-list">
      <view v-for="g in goodsList" :key="g.id" class="goods-item">
        <goods-card :goods="g" />
      </view>
      <view v-if="!goodsList.length" class="empty">
        <text class="empty-icon">🛒</text>
        <text class="empty-text">暂无相关闲置, 去看看别的吧</text>
      </view>
    </view>
  </view>
</template>

<script>
import { ref } from 'vue'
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
      page: 1,
      loading: false
    }
  },
  onLoad() {
    this.fetchGoods()
  },
  onShow() {
    // 返回本页时刷新(发布新商品后可见)
    this.fetchGoods()
  },
  // #ifdef APP-PLUS
  onNavigationBarButtonTap() {},
  // #endif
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
      // mock 数据量小, 这里模拟分页合并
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
    padding: 16rpx 24rpx;
    background: #fff;

    .search-input {
      display: flex;
      align-items: center;
      background: #f5f5f5;
      border-radius: 32rpx;
      padding: 16rpx 28rpx;

      .search-icon {
        font-size: 28rpx;
        margin-right: 12rpx;
      }
      .search-placeholder {
        font-size: 28rpx;
        color: #999;
      }
    }
  }

  .cate-scroll {
    background: #fff;
    white-space: nowrap;
    width: 100%;

    .cate-list {
      display: inline-flex;
      padding: 16rpx 24rpx;

      .cate-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-right: 44rpx;

        .cate-icon {
          font-size: 40rpx;
          margin-bottom: 6rpx;
          opacity: 0.9;
        }
        .cate-name {
          font-size: 24rpx;
          color: #666;
        }
        &.active .cate-name {
          color: #ff6a00;
          font-weight: 600;
        }
      }
    }
  }

  .goods-list {
    padding: 20rpx 24rpx 120rpx;

    .empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-top: 120rpx;
      .empty-icon {
        font-size: 120rpx;
      }
      .empty-text {
        color: #999;
        font-size: 28rpx;
        margin-top: 20rpx;
      }
    }
  }
}
</style>
