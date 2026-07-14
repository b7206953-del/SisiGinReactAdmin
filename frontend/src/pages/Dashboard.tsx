import { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Table, Typography, Tag, Space, Progress } from 'antd';
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  TeamOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { StatItem, UserItem } from '../types';
import { fetchStats, fetchUsers, fetchTrend } from '../mock';
import { palette } from '../theme/ruyiTheme';

const { Title, Text } = Typography;

export default function Dashboard() {
  const [stats, setStats] = useState<StatItem[]>([]);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [trend, setTrend] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchStats(), fetchUsers(), fetchTrend()]).then(([s, u, t]) => {
      setStats(s);
      setUsers(u);
      setTrend(t);
      setLoading(false);
    });
  }, []);

  const maxPv = Math.max(...trend.map((t) => t.pv), 1);

  const columns: ColumnsType<UserItem> = [
    { title: 'ID', dataIndex: 'id', width: 60, align: 'center' },
    { title: '用户名', dataIndex: 'username', render: (v) => <Text style={{ color: palette.text }}>{v}</Text> },
    { title: '昵称', dataIndex: 'nickname' },
    { title: '角色', dataIndex: 'role', render: (r) => <Tag color="blue">{r}</Tag> },
    {
      title: '状态',
      dataIndex: 'status',
      render: (s) =>
        s === 'enabled' ? (
          <Tag color="success">启用</Tag>
        ) : (
          <Tag color="default">停用</Tag>
        ),
    },
    { title: '最近登录', dataIndex: 'lastLogin' },
    { title: '创建时间', dataIndex: 'createdAt' },
  ];

  return (
    <div>
      {/* 标题区 */}
      <Space direction="vertical" size={4} style={{ marginBottom: 20 }}>
        <Title level={3} style={{ color: palette.text, margin: 0 }}>
          工作台
          <span style={{ fontSize: 14, color: palette.gold, marginLeft: 12, fontWeight: 400 }}>
            · Sisi国风 · 数据概览
          </span>
        </Title>
        <Text style={{ color: palette.textMuted }}>
          欢迎回来，娜娜。以下是今日系统关键指标与用户动态。
        </Text>
      </Space>

      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 20 }}>
        {stats.map((s) => {
          const up = s.trend >= 0;
          return (
            <Col xs={24} sm={12} lg={6} key={s.key}>
              <Card
                variant="borderless"
                style={{
                  borderTop: `2px solid ${palette.gold}`,
                  boxShadow: '0 4px 18px rgba(0,0,0,0.35)',
                }}
                loading={loading}
              >
                <Statistic
                  title={s.title}
                  value={s.value}
                  precision={s.precision}
                  suffix={s.suffix}
                  valueStyle={{ color: palette.text, fontFamily: 'DIN, sans-serif' }}
                />
                <div style={{ marginTop: 8, color: up ? '#22C55E' : '#EF4444', fontSize: 13 }}>
                  {up ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {Math.abs(s.trend)}% 同比
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Row gutter={16}>
        {/* 访问趋势（自绘柱状，贴合主题） */}
        <Col xs={24} lg={14}>
          <Card
            title={<span style={{ color: palette.text }}><RiseOutlined style={{ color: palette.primary }} /> 近 7 日访问趋势</span>}
            variant="borderless"
            style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.35)', height: '100%' }}
            loading={loading}
          >
            <Space align="end" style={{ height: 260, gap: 18, padding: '0 4px' }}>
              {trend.map((t) => (
                <div key={t.day} style={{ textAlign: 'center', width: '100%' }}>
                  <div style={{ height: 200, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                    <div
                      style={{
                        width: 26,
                        height: `${(t.pv / maxPv) * 180}px`,
                        background: `linear-gradient(180deg, ${palette.primary}, rgba(47,107,255,0.25))`,
                        borderRadius: '4px 4px 0 0',
                        boxShadow: '0 0 10px rgba(47,107,255,0.4)',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          top: -20,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          color: palette.gold,
                          fontSize: 11,
                        }}
                      >
                        {(t.pv / 1000).toFixed(1)}k
                      </span>
                    </div>
                  </div>
                  <div style={{ color: palette.textMuted, fontSize: 12, marginTop: 8 }}>{t.day}</div>
                </div>
              ))}
            </Space>
          </Card>
        </Col>

        {/* 用户构成 + 概览 */}
        <Col xs={24} lg={10}>
          <Card
            title={<span style={{ color: palette.text }}><TeamOutlined style={{ color: palette.primary }} /> 用户总览</span>}
            variant="borderless"
            style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.35)', height: '100%' }}
            loading={loading}
          >
            <Space direction="vertical" style={{ width: '100%' }} size={18}>
              <div>
                <Text style={{ color: palette.textMuted }}>启用用户占比</Text>
                <Progress
                  percent={Math.round((users.filter((u) => u.status === 'enabled').length / users.length) * 100)}
                  strokeColor={{ from: palette.primary, to: palette.gold }}
                />
              </div>
              <div>
                <Text style={{ color: palette.textMuted }}>系统角色分布（超级管理员 / 运营 / 开发 / 编辑 / 只读）</Text>
                <Progress percent={20} showInfo={false} strokeColor={palette.primary} />
                <Progress percent={40} showInfo={false} strokeColor="#22C55E" />
                <Progress percent={20} showInfo={false} strokeColor={palette.gold} />
                <Progress percent={20} showInfo={false} strokeColor="#A9B8D6" />
              </div>
              <Text style={{ color: palette.textMuted }}>
                共 <Text style={{ color: palette.gold }}>{users.length}</Text> 名示例用户，详见下方列表。
              </Text>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* 用户列表 */}
      <Card
        title={<span style={{ color: palette.text }}>用户管理（示例数据）</span>}
        variant="borderless"
        style={{ marginTop: 20, boxShadow: '0 4px 18px rgba(0,0,0,0.35)' }}
        loading={loading}
      >
        <Table<UserItem>
          rowKey="id"
          columns={columns}
          dataSource={users}
          pagination={{ pageSize: 5 }}
          size="middle"
        />
      </Card>
    </div>
  );
}
