'use client'
import { useRouter } from 'next/navigation'
import { Row, Col, Card, Statistic, Typography, Tag, Badge, List, Space, Divider } from 'antd'
import {
  TeamOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  HeartOutlined,
} from '@ant-design/icons'

const { Title, Text, Paragraph } = Typography

const stats = [
  { label: '総動物数', value: 245, suffix: '頭', icon: <HeartOutlined />, color: '#1a6b36' },
  { label: '飼育種類数', value: 89, suffix: '種', icon: <EnvironmentOutlined />, color: '#0288d1' },
  { label: '本日の来園者', value: 1247, suffix: '人', icon: <TeamOutlined />, color: '#f57c00' },
  { label: '飼育員', value: 42, suffix: '名', icon: <CalendarOutlined />, color: '#7b1fa2' },
]

const categories = [
  { label: '哺乳類', path: '/animals/mammals', icon: '🦁', count: 45, color: '#ff9800' },
  { label: '鳥類', path: '/animals/birds', icon: '🦜', count: 78, color: '#1976d2' },
  { label: '爬虫類', path: '/animals/reptiles', icon: '🐊', count: 34, color: '#388e3c' },
  { label: '水生動物', path: '/animals/aquatic', icon: '🐬', count: 56, color: '#0097a7' },
  { label: '園内マップ', path: '/facilities/map', icon: '🗺', count: null, color: '#7b1fa2' },
  { label: 'レストラン', path: '/facilities/restaurant', icon: '🍽', count: null, color: '#c62828' },
]

const news = [
  { date: '2025/05/05', text: 'こどもの日スペシャルイベント開催！入園無料デー', tag: 'イベント', color: 'green' },
  { date: '2025/05/03', text: '新しい仲間「ホッキョクグマ」が仲間入りしました', tag: 'お知らせ', color: 'blue' },
  { date: '2025/04/28', text: 'ライオンの赤ちゃんが誕生しました🦁', tag: 'ニュース', color: 'gold' },
  { date: '2025/04/20', text: 'ナイトZOO 夏季限定プログラムの予約受付開始', tag: 'イベント', color: 'green' },
]

export default function HomePage() {
  const router = useRouter()

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>
          ようこそ、Zoo Portal へ 🦁
        </Title>
        <Text type="secondary">本日の動物園の状況をご確認いただけます。2025年5月2日（金）</Text>
      </div>

      {/* Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 28 }}>
        {stats.map((s) => (
          <Col xs={24} sm={12} md={6} key={s.label}>
            <Card
              styles={{ body: { padding: '20px 24px' } }}
              style={{ borderRadius: 12, transition: 'box-shadow 0.2s' }}
              hoverable
            >
              <Statistic
                title={<Text type="secondary">{s.label}</Text>}
                value={s.value}
                suffix={s.suffix}
                prefix={<span style={{ fontSize: 20, marginRight: 4 }}>{s.icon}</span>}
                valueStyle={{ color: s.color, fontWeight: 700 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]}>
        {/* Category Links */}
        <Col xs={24} md={16}>
          <Title level={5} style={{ marginBottom: 16 }}>カテゴリー</Title>
          <Row gutter={[12, 12]}>
            {categories.map((cat) => (
              <Col xs={24} sm={12} key={cat.path}>
                <Card
                  hoverable
                  onClick={() => router.push(cat.path)}
                  style={{ borderRadius: 12, cursor: 'pointer' }}
                  styles={{ body: { padding: '14px 18px' } }}
                >
                  <Space size={14}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 10,
                        backgroundColor: cat.color + '18',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                        flexShrink: 0,
                      }}
                    >
                      {cat.icon}
                    </div>
                    <div>
                      <Text strong style={{ fontSize: 15 }}>{cat.label}</Text>
                      {cat.count && (
                        <div>
                          <Tag color="default" style={{ fontSize: 11, marginTop: 2 }}>
                            {cat.count}種
                          </Tag>
                        </div>
                      )}
                    </div>
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>

        {/* News */}
        <Col xs={24} md={8}>
          <Title level={5} style={{ marginBottom: 16 }}>お知らせ</Title>
          <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
            <List
              dataSource={news}
              renderItem={(item, index) => (
                <List.Item
                  style={{
                    padding: '14px 20px',
                    borderBottom: index < news.length - 1 ? '1px solid #f0f0f0' : 'none',
                  }}
                >
                  <div style={{ width: '100%' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 4,
                      }}
                    >
                      <Text type="secondary" style={{ fontSize: 12 }}>{item.date}</Text>
                      <Tag color={item.color} style={{ fontSize: 10, margin: 0 }}>{item.tag}</Tag>
                    </div>
                    <Text style={{ fontSize: 13 }}>{item.text}</Text>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
