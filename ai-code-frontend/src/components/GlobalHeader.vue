<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { appMenuItems, type AppMenuItem } from '@/config/menu'
// 若 public/logo.png 不存在，则自动回退到内置 svg
// 注意：请在项目 public 目录添加 logo.png 以替换默认图标
import logoSvg from '@/assets/logo.png'

const menuItems = ref<AppMenuItem[]>(appMenuItems)

const router = useRouter()

const logoPng = '/logo.png'

const onMenuClick = (info: { key: string }) => {
  const target = menuItems.value.find((m) => m.key === info.key)
  if (target?.path) {
    router.push(target.path)
  }
}
</script>

<template>
  <div class="global-header">
    <div class="global-header__left" @click="() => router.push('/')">
      <img
        class="logo"
        alt="logo"
        :src="logoPng"
        @error="
          (e: any) => {
            e.target.src = logoSvg
          }
        "
      />
      <span class="title">AI Code</span>
    </div>

    <div class="global-header__center">
      <a-menu
        mode="horizontal"
        :items="menuItems.map((i) => ({ key: i.key, label: i.label }))"
        @click="onMenuClick"
        style="border-bottom: none"
      />
    </div>

    <div class="global-header__right">
      <a-button type="primary">登录</a-button>
    </div>
  </div>
</template>

<style scoped>
.global-header {
  display: flex;
  align-items: center;
  height: 64px;
  gap: 12px;
}

.global-header__left {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.logo {
  width: 32px;
  height: 32px;
}

.title {
  font-size: 16px;
  font-weight: 600;
}

.global-header__center {
  flex: 1;
  display: flex;
  align-items: center;
}

.global-header__right {
  display: flex;
  align-items: center;
}

@media (max-width: 768px) {
  .title {
    display: none;
  }
}
</style>
