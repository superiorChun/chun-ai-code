export interface AppMenuItem {
  key: string
  label: string
  path?: string
}

export const appMenuItems: AppMenuItem[] = [
  { key: 'home', label: '首页', path: '/' },
  { key: 'about', label: '关于', path: '/about' },
]
