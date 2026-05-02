'use client'
import { Row, Col, Card, Tag, Button, Typography, Space, Alert } from 'antd'
import { CalendarOutlined, TeamOutlined, DollarOutlined } from '@ant-design/icons'

const { Title, Text, Paragraph } = Typography

const specialEvents = [
  {
    emoji: '🌙',
    name: 'ナイトZOO 〜夜の動物たちの世界〜',
    period: '2025年6月〜8月 毎週土曜 18:00〜20:00',
    description: '閉園後の特別開園。夜行性動物の生き生きとした姿を観察できる夏季限定の特別イベント。幻想的な夜の動物園をお楽しみください。',
    price: '¥2,500（別途入園料）',
    tag: '夏季限定',
    tagColor: 'purple',
    capacity: '定員100名・要予約',
  },
  {
    emoji: '🔍',
    name: 'バックヤードツアー',
    period: '毎月第1・第3日曜 10:00〜11:30',
    description: '飼育員と一緒に普段は立入禁止のバックヤードを見学。動物の食事準備・健康管理・医療の様子をご覧いただけます。',
    price: '¥3,000（入園料別）',
    tag: '要予約',
    tagColor: 'orange',
    capacity: '定員20名・要予約',
  },
  {
    emoji: '🐰',
    name: 'ふれあい動物体験',
    period: '毎週土日祝 11:00〜12:00 / 14:00〜15:00',
    description: 'ウサギ・モルモット・ヤギ・ヒツジなどの小動物に直接触れることができる体験コーナー。お子様に大変人気のイベントです。',
    price: '無料（入園料のみ）',
    tag: '無料',
    tagColor: 'green',
    capacity: '先着30名（当日受付）',
  },
  {
    emoji: '📸',
    name: '動物写真撮影会',
    period: '年4回開催（3月・6月・9月・12月）',
    description: '飼育員立ち会いのもと、お気に入りの動物の近くで記念撮影ができる特別イベント。プロカメラマンによる撮影アドバイスもあります。',
    price: '¥1,500（1組）',
    tag: '人気',
    tagColor: 'red',
    capacity: '定員15組・要予約',
  },
  {
    emoji: '🎓',
    name: '飼育員のお仕事体験',
    period: '春・夏・冬休み期間中',
    description: '小学生対象の飼育員体験プログラム。動物の餌やり・清掃・健康チェックなど、飼育員の一日を体験できます。',
    price: '¥2,000',
    tag: '教育',
    tagColor: 'blue',
    capacity: '定員10名・要予約',
  },
  {
    emoji: '🌸',
    name: 'ZOO ウェディング',
    period: '通年（要相談）',
    description: '動物たちに囲まれた特別な結婚式・記念撮影ができる、世界でひとつだけのウェディングプラン。詳細はお問い合わせください。',
    price: '¥150,000〜',
    tag: '特別',
    tagColor: 'magenta',
    capacity: '完全予約制',
  },
]

export default function SpecialEventsPage() {
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>⭐ 特別イベント</Title>
        <Text type="secondary">動物園ならではの特別な体験をご提供しています。</Text>
      </div>

      <Alert
        message="📞 予約・お問い合わせ：050-XXXX-XXXX（9:00〜17:00 年中無休）／ 📧 info@zooportal.example.jp"
        type="success"
        showIcon={false}
        style={{ marginBottom: 24, borderRadius: 8 }}
      />

      <Row gutter={[20, 20]}>
        {specialEvents.map((event) => (
          <Col xs={24} md={12} key={event.name}>
            <Card
              hoverable
              style={{ borderRadius: 12, height: '100%' }}
              styles={{ body: { padding: '20px 24px' } }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <Space size={12} align="start">
                  <span style={{ fontSize: 40, lineHeight: 1 }}>{event.emoji}</span>
                  <Title level={5} style={{ margin: 0, lineHeight: 1.3 }}>{event.name}</Title>
                </Space>
                <Tag color={event.tagColor} style={{ flexShrink: 0, fontWeight: 700 }}>{event.tag}</Tag>
              </div>

              <Space direction="vertical" size={4} style={{ width: '100%', marginBottom: 14 }}>
                <Text style={{ fontSize: 13 }}>
                  <CalendarOutlined style={{ marginRight: 6, color: '#1a6b36' }} />
                  {event.period}
                </Text>
                <Text style={{ fontSize: 13 }}>
                  <DollarOutlined style={{ marginRight: 6, color: '#f57c00' }} />
                  {event.price}
                </Text>
                <Text style={{ fontSize: 13 }}>
                  <TeamOutlined style={{ marginRight: 6, color: '#0288d1' }} />
                  {event.capacity}
                </Text>
              </Space>

              <Paragraph type="secondary" style={{ fontSize: 13, marginBottom: 16 }}>
                {event.description}
              </Paragraph>

              <Space>
                <Button type="primary" size="small" style={{ borderRadius: 6 }}>予約する</Button>
                <Button type="default" size="small" style={{ borderRadius: 6 }}>詳細を見る</Button>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
