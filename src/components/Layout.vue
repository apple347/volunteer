<template>
  <div class="layout">
    <!-- 侧边栏 -->
    <div class="sidebar">
      <div class="logo">
        <h2>志愿者管理系统</h2>
      </div>
      <el-menu
        :default-active="$route.path"
        class="sidebar-menu"
        router
        background-color="#359381"
        text-color="#ffffff"
        active-text-color="#ffffff"
      >
        <el-menu-item index="/admin">
          <el-icon><User /></el-icon>
          <span>管理员管理</span>
        </el-menu-item>
        <el-menu-item index="/volunteer">
          <el-icon><UserFilled /></el-icon>
          <span>志愿者管理</span>
        </el-menu-item>
        <el-menu-item index="/statistics">
          <el-icon><PieChart /></el-icon>
          <span>数据统计</span>
        </el-menu-item>
      </el-menu>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 顶部标题栏 -->
      <div class="header">
        <h1>{{ currentPageTitle }}</h1>
        <div class="user-info">
          <el-avatar :size="32" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
          <span>管理员</span>
        </div>
      </div>

      <!-- 路由视图 -->
      <div class="content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  name: 'Layout',
  setup() {
    const route = useRoute()
    
    const currentPageTitle = computed(() => {
      return route.meta.title || '志愿者管理系统'
    })

    return {
      currentPageTitle
    }
  }
}
</script>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  overflow: hidden;
}

.sidebar {
  width: 200px;
  background-color: #359381;
  color: white;
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1000;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.logo {
  padding: 20px 20px 20px 20px;
  text-align: center;
  border-bottom: 1px solid #435266;
  margin: 0;
}

.logo h2 {
  color: #fff;
  margin: 0;
  font-size: 18px;
}

.sidebar-menu {
  flex: 1;
  border: none;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
  margin-left: 200px;
  height: 100vh;
  margin-top: 0;
  padding-top: 0;
  box-sizing: border-box;
}

.header {
  background-color: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin: 0;
}

.header h1 {
  margin: 0;
  color: #303133;
  font-size: 24px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #606266;
}

.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  box-sizing: border-box;
}
</style>
