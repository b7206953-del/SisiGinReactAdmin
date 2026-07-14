import { useState } from 'react';
import { Layout, theme } from 'antd';
import AppHeader from './components/Layout/Header';
import AppSider from './components/Layout/Sider';
import Dashboard from './pages/Dashboard';

const { Header, Sider, Content } = Layout;

/**
 * 根布局（娜娜指定的后台默认布局）：
 * - 顶部 Header 固定高度 64px（不滚动）
 * - 左侧 Sider 固定宽度 220px（不滚动，内部菜单区可滚动）
 * - 内容区自适应剩余空间，超高时内部滚动（不撑破整页）
 * - 整体宽高 = 100vw x 100vh，铺满全屏
 */
export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgBase, colorTextBase, colorBorderSecondary },
  } = theme.useToken();

  return (
    <Layout style={{ height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* 顶部固定 */}
      <Header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 64,
          lineHeight: '64px',
          zIndex: 100,
          padding: 0,
          background: '#0E2240',
          borderBottom: `1px solid rgba(212,175,55,0.22)`,
        }}
      >
        <AppHeader collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </Header>

      <Layout style={{ height: '100vh', paddingTop: 64 }}>
        {/* 左侧固定 */}
        <Sider
          width={220}
          collapsedWidth={72}
          collapsed={collapsed}
          theme="dark"
          style={{
            position: 'fixed',
            left: 0,
            top: 64,
            bottom: 0,
            overflow: 'hidden',
            background: '#0B1C38',
            borderRight: `1px solid rgba(212,175,55,0.18)`,
          }}
        >
          <AppSider collapsed={collapsed} />
        </Sider>

        {/* 内容区：自适应 + 超高内部滚动 */}
        <Layout
          style={{
            marginLeft: collapsed ? 72 : 220,
            height: '100vh',
            background: colorBgBase,
            transition: 'margin-left 0.2s',
          }}
        >
          <Content
            style={{
              height: 'calc(100vh - 64px)',
              overflow: 'auto', // 内容超高时这里滚动
              padding: 24,
              color: colorTextBase,
            }}
          >
            <Dashboard />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}
