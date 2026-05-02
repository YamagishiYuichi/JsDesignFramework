'use client'
import { Row, Col, Card, Tag, Typography, Space } from 'antd'

const { Title, Text } = Typography

const zones = [
  { name: 'アフリカゾーン', icon: '🌍', color: '#ff9800', bg: '#fff8e1', animals: ['ライオン', 'ゾウ', 'キリン', 'チーター', 'シマウマ'], area: 'A棟・B棟' },
  { name: 'アジアゾーン', icon: '🌏', color: '#4caf50', bg: '#e8f5e9', animals: ['パンダ', 'アムールトラ', 'オランウータン', 'インドゾウ'], area: 'C棟' },
  { name: '水族館', icon: '🐬', color: '#0288d1', bg: '#e1f5fe', animals: ['サメ', 'イルカ', 'タコ', 'クラゲ', 'アザラシ'], area: 'D棟' },
  { name: '鳥類ゾーン', icon: '🦜', color: '#7b1fa2', bg: '#f3e5f5', animals: ['フラミンゴ', 'ペンギン', 'フクロウ', 'ワシ', 'オウム'], area: 'E棟' },
  { name: '爬虫類館', icon: '🐊', color: '#5d4037', bg: '#efebe9', animals: ['ワニ', 'コモドオオトカゲ', 'アナコンダ', 'カメレオン', 'カメ'], area: 'F棟' },
  { name: 'こどもの動物園', icon: '🐰', color: '#e91e63', bg: '#fce4ec', animals: ['ウサギ', 'モルモット', 'ヤギ', 'ヒツジ', 'ミニブタ'], area: 'G棟' },
]

const facilities = [
  { name: 'レストラン', icon: '🍽', location: 'メインゲート近く' },
  { name: '土産物店', icon: '🛍', location: '出口付近' },
  { name: '授乳室', icon: '👶', location: '各ゾーン内' },
  { name: '救護室', icon: '🏥', location: '管理棟' },
  { name: 'ATM', icon: '💳', location: 'メインゲート' },
  { name: '駐車場', icon: '🚗', location: '正面・裏口' },
]

export default function MapPage() {
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>🗺 園内マップ</Title>
        <Text type="secondary">各ゾーンの場所と飼育動物をご確認いただけます。</Text>
      </div>

      {/* Visual Map Grid */}
      <Card style={{ borderRadius: 12, marginBottom: 28 }} styles={{ body: { padding: 24 } }}>
        <Title level={5} style={{ marginBottom: 16 }}>ゾーンマップ</Title>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12,
          }}
        >
          {zones.map((zone) => (
            <div
              key={zone.name}
              style={{
                padding: 16,
                borderRadius: 10,
                backgroundColor: zone.bg,
                border: `2px solid ${zone.color}40`,
                transition: 'transform 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <div style={{ fontWeight: 700, color: zone.color, marginBottom: 2, fontSize: 14 }}>
                {zone.icon} {zone.name}
              </div>
              <Text type="secondary" style={{ fontSize: 11 }}>{zone.area}</Text>
              <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {zone.animals.slice(0, 3).map((a) => (
                  <Tag
                    key={a}
                    style={{ fontSize: 10, padding: '0 6px', margin: 0, backgroundColor: zone.color + '18', borderColor: zone.color + '40', color: zone.color }}
                  >
                    {a}
                  </Tag>
                ))}
                {zone.animals.length > 3 && (
                  <Tag style={{ fontSize: 10, padding: '0 6px', margin: 0 }}>+{zone.animals.length - 3}</Tag>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Facilities List */}
      <Title level={5} style={{ marginBottom: 16 }}>施設一覧</Title>
      <Row gutter={[12, 12]}>
        {facilities.map((f) => (
          <Col xs={24} sm={12} md={8} key={f.name}>
            <Card style={{ borderRadius: 10 }} styles={{ body: { padding: '14px 18px' } }}>
              <Space size={12}>
                <span style={{ fontSize: 28 }}>{f.icon}</span>
                <div>
                  <Text strong style={{ fontSize: 14 }}>{f.name}</Text>
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>{f.location}</Text>
                  </div>
                </div>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
