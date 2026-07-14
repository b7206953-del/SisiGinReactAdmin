// 全局类型定义
export interface StatItem {
  key: string;
  title: string;
  value: number;
  suffix?: string;
  precision?: number;
  trend: number; // 同比，正为涨，负为跌
}

export interface UserItem {
  id: number;
  username: string;
  nickname: string;
  role: string;
  status: 'enabled' | 'disabled';
  lastLogin: string;
  createdAt: string;
}

export interface MenuItem {
  key: string;
  label: string;
  icon?: string; // antd icon 名
  children?: MenuItem[];
}
