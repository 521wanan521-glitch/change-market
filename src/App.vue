<script>
export default {
  onLaunch: function () {
    console.log('易换 App Launch')
  },
  onShow: function () {
    console.log('易换 App Show')
  },
  onHide: function () {
    console.log('易换 App Hide')
  }
}
</script>

<style lang="scss">
/* ============ 全局设计规范 ============ */
/* 主色：品牌橙（按钮/强调）  价格色：醒目红  背景：浅灰 */
page {
  background-color: #f5f6f8;
  font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', 'PingFang SC',
    'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  color: #1f2329;
  font-size: 28rpx;
  line-height: 1.5;
}

/* 通用工具类 */
.flex {
  display: flex;
  align-items: center;
}
.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.text-ellipsis {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.text-2lines {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* 设计 tokens */
.theme-color {
  color: #ff6a00;
}
.theme-bg {
  background-color: #ff6a00;
}
.price-color {
  color: #ff3b30;
}

/* 通用卡片（白底圆角 + 轻阴影） */
.card {
  background: #fff;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(31, 35, 41, 0.04);
}
</style>
