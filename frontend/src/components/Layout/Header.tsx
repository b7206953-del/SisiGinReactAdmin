import { Layout, Button, Typography, Space, Badge, Avatar, Tooltip } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  QuestionCircleOutlined,
  UserOutlined,
  CrownOutlined,
} from '@ant-design/icons';
import { palette } from '../../theme/ruyiTheme';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

/**
 * 顶部固定 Header：品牌（Sisi国风）+ 折叠按钮 + 右侧通知/帮助/用户
 */
export default function AppHeader({ collapsed, onToggle }: Props) {
  return (
    <AntHeader
      style={{
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        background: palette.inkSoft,
      }}
    >
      {/* 左侧：折叠 + 品牌 */}
      <Space size={16} align="center">
        <Button
          type="text"
          onClick={onToggle}
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          style={{ color: palette.text, fontSize: 18 }}
        />
        <Space align="center" size={10}>
          <span
            style={{
              display: 'inline-block',
              width: 30,
              height: 30,
              borderRadius: 8,
              background: `linear-gradient(135deg, ${palette.primary}, #1E4FD0)`,
              color: '#fff',
              textAlign: 'center',
              lineHeight: '30px',
              fontWeight: 700,
              boxShadow: `0 0 12px rgba(47,107,255,0.5)`,
            }}
          >
            如
          </span>
          <Text
            style={{
              color: palette.text,
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: 1,
              fontFamily: "'STKaiti','KaiTi','PingFang SC',serif",
            }}
          >
            Sisi · 管理后台
          </Text>
          <span
            style={{
              fontSize: 12,
              color: palette.gold,
              border: `1px solid ${palette.line}`,
              borderRadius: 4,
              padding: '0 6px',
              lineHeight: '18px',
              background: palette.goldSoft,
            }}
          >
            国风科技蓝
          </span>
        </Space>
      </Space>

      {/* 右侧：操作区 */}
      <Space size={6} align="center">
        <Tooltip title="通知">
          <Badge count={5} size="small" color={palette.gold}>
            <Button type="text" icon={<BellOutlined style={{ color: palette.text }} />} />
          </Badge>
        </Tooltip>
        <Tooltip title="帮助">
          <Button type="text" icon={<QuestionCircleOutlined style={{ color: palette.text }} />} />
        </Tooltip>
        <Space size={8} style={{ marginLeft: 8 }}>
          <Avatar
            size={34}
            style={{ background: 'rgba(212,175,55,0.18)', color: palette.gold }}
            icon={<UserOutlined />}
          />
          <Space direction="vertical" size={0} style={{ lineHeight: 1.2 }}>
            <Text style={{ color: palette.text, fontSize: 13 }}>娜娜</Text>
            <Text style={{ color: palette.textMuted, fontSize: 11 }}>
              <CrownOutlined style={{ color: palette.gold }} /> 超级管理员
            </Text>
          </Space>
        </Space>
      </Space>
    </AntHeader>
  );
}
