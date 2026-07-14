import type { ThemeConfig } from 'antd';

/**
 * 主题：Sisi国风科技蓝
 * 深墨蓝底 + 科技蓝主色 + 国风金线点缀，整体科技感中带东方韵味。
 */
export const ruyiTheme: ThemeConfig = {
  token: {
    colorPrimary: '#2F6BFF',          // 科技蓝（主色）
    colorInfo: '#2F6BFF',
    colorSuccess: '#22C55E',
    colorWarning: '#F59E0B',
    colorError: '#EF4444',
    colorTextBase: '#E6EDF7',         // 浅色文字（深底）
    colorBgBase: '#0A1830',           // 深墨蓝底
    borderRadius: 8,
    fontFamily:
      "'PingFang SC','Microsoft YaHei','Noto Sans SC','Source Han Sans SC',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
    fontSize: 14,
  },
  components: {
    Layout: {
      headerBg: '#0E2240',            // 顶栏：稍亮的墨蓝
      headerHeight: 64,               // 顶部固定高度
      headerPadding: '0 24px',
      siderBg: '#0B1C38',             // 侧栏：深墨蓝
      bodyBg: '#0A1830',              // 内容区底色
      footerBg: '#0A1830',
    },
    Menu: {
      darkItemBg: '#0B1C38',
      darkSubMenuItemBg: '#081427',
      darkItemSelectedBg: '#2F6BFF',  // 选中态科技蓝
      darkItemColor: '#A9B8D6',
      darkItemSelectedColor: '#FFFFFF',
      itemBorderRadius: 8,
    },
    Card: {
      colorBgContainer: '#0E2240',
      headerBg: '#0E2240',
    },
    Statistic: {
      colorTextDescription: '#A9B8D6',
    },
  },
};

/** 主题色板（供自定义样式引用） */
export const palette = {
  ink: '#0A1830',            // 深墨蓝底
  inkSoft: '#0E2240',        // 卡片/顶栏
  sider: '#0B1C38',          // 侧栏
  primary: '#2F6BFF',        // 科技蓝
  gold: '#D4AF37',           // 国风金
  goldSoft: 'rgba(212,175,55,0.18)',
  text: '#E6EDF7',
  textMuted: '#A9B8D6',
  line: 'rgba(212,175,55,0.22)', // 金线
};
