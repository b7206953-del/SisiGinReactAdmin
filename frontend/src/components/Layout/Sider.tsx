import React from 'react';
import { Menu, Typography } from 'antd';
import {
  DashboardOutlined,
  SettingOutlined,
  FileTextOutlined,
  BarChartOutlined,
  ToolOutlined,
} from '@ant-design/icons';
import { navMenus } from '../../mock';
import { palette } from '../../theme/ruyiTheme';

const { Text } = Typography;

const iconMap: Record<string, React.ReactNode> = {
  DashboardOutlined: <DashboardOutlined />,
  SettingOutlined: <SettingOutlined />,
  FileTextOutlined: <FileTextOutlined />,
  BarChartOutlined: <BarChartOutlined />,
  ToolOutlined: <ToolOutlined />,
};

/** 递归把 MenuItem 转成 antd Menu items */
function toMenuItems(menus: typeof navMenus, collapsed: boolean) {
  return menus.map((m) => ({
    key: m.key,
    icon: m.icon ? iconMap[m.icon] : undefined,
    label: collapsed ? '' : m.label,
    children: m.children ? toMenuItems(m.children, collapsed) : undefined,
  }));
}

interface Props {
  collapsed: boolean;
}

/**
 * 左侧固定 Sider：菜单区，超高时可内部滚动
 */
export default function AppSider({ collapsed }: Props) {
  const items = toMenuItems(navMenus, collapsed);
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: palette.sider,
      }}
    >
      {/* 菜单（可滚动区域） */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['/dashboard']}
          defaultOpenKeys={['system']}
          inlineCollapsed={collapsed}
          items={items}
          style={{ borderRight: 0, background: palette.sider, paddingTop: 8 }}
        />
      </div>

      {/* 底部品牌落款（金线分隔，国风韵味） */}
      {!collapsed && (
        <div
          style={{
            padding: '12px 16px',
            borderTop: `1px solid ${palette.line}`,
            color: palette.textMuted,
            fontSize: 12,
          }}
        >
          <Text style={{ color: palette.gold, fontSize: 12, letterSpacing: 2 }}>
            如 意
          </Text>
          <br />
          <span style={{ opacity: 0.8 }}>Sisi · Gin React Admin</span>
        </div>
      )}
    </div>
  );
}
