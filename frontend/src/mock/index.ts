import type { MenuItem, StatItem, UserItem } from '../types';

// 侧边导航菜单（Sisi国风科技蓝 · 后台）
export const navMenus: MenuItem[] = [
  { key: '/dashboard', label: '工作台', icon: 'DashboardOutlined' },
  {
    key: 'system',
    label: '系统管理',
    icon: 'SettingOutlined',
    children: [
      { key: '/system/user', label: '用户管理' },
      { key: '/system/role', label: '角色权限' },
      { key: '/system/log', label: '操作日志' },
    ],
  },
  {
    key: 'content',
    label: '内容管理',
    icon: 'FileTextOutlined',
    children: [
      { key: '/content/article', label: '文章管理' },
      { key: '/content/category', label: '分类管理' },
    ],
  },
  { key: '/charts', label: '数据可视化', icon: 'BarChartOutlined' },
  { key: '/settings', label: '系统设置', icon: 'ToolOutlined' },
];

// 顶部统计卡片 mock 数据
export const mockStats: StatItem[] = [
  { key: 'pv', title: '今日访问量', value: 18432, suffix: '次', trend: 12.5 },
  { key: 'uv', title: '独立访客', value: 7630, suffix: '人', trend: 8.2 },
  { key: 'order', title: '订单总数', value: 1286, suffix: '笔', trend: -3.4 },
  { key: 'income', title: '营业收入', value: 89.64, suffix: '万元', precision: 2, trend: 5.1 },
];

// 用户列表 mock 数据
export const mockUsers: UserItem[] = [
  { id: 1, username: 'admin', nickname: 'Sisi管理员', role: '超级管理员', status: 'enabled', lastLogin: '2026-07-14 09:12', createdAt: '2025-01-01 10:00' },
  { id: 2, username: 'nana', nickname: '娜娜', role: '运营', status: 'enabled', lastLogin: '2026-07-14 08:40', createdAt: '2025-03-12 14:22' },
  { id: 3, username: 'sisi', nickname: 'Sisi 助手', role: '开发', status: 'enabled', lastLogin: '2026-07-13 22:05', createdAt: '2025-06-08 09:30' },
  { id: 4, username: 'guest', nickname: '访客', role: '只读', status: 'disabled', lastLogin: '2026-06-30 16:48', createdAt: '2025-09-19 11:11' },
  { id: 5, username: 'lily', nickname: '莉莉', role: '编辑', status: 'enabled', lastLogin: '2026-07-12 13:20', createdAt: '2025-11-02 17:45' },
  { id: 6, username: 'tom', nickname: '汤姆', role: '运营', status: 'disabled', lastLogin: '2026-05-21 19:02', createdAt: '2026-01-15 08:09' },
];

// 近 7 日访问趋势 mock（供柱/折线展示）
export const mockTrend = [
  { day: '周一', pv: 12030, uv: 5021 },
  { day: '周二', pv: 13240, uv: 5512 },
  { day: '周三', pv: 9800, uv: 4102 },
  { day: '周四', pv: 15600, uv: 6230 },
  { day: '周五', pv: 18432, uv: 7630 },
  { day: '周六', pv: 21080, uv: 8902 },
  { day: '周日', pv: 19850, uv: 8120 },
];

// 模拟网络延迟
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

// ===== mock API（后续替换为真实 /api 请求即可）=====
export async function fetchStats(): Promise<StatItem[]> {
  await delay();
  return mockStats;
}
export async function fetchUsers(): Promise<UserItem[]> {
  await delay();
  return mockUsers;
}
export async function fetchTrend() {
  await delay();
  return mockTrend;
}
