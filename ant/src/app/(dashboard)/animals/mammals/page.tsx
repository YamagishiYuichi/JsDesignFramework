'use client'
import { Row, Col, Card, Tag, Button, Typography, Space } from 'antd'

const { Title, Text, Paragraph } = Typography

const animals = [
  {
    emoji: '🦁',
    name: 'ライオン',
    scientific: 'Panthera leo',
    habitat: 'アフリカのサバンナ',
    description: '百獣の王として知られるライオン。群れで生活し、メスが主に狩りを担当します。雄のたてがみが特徴的です。',
    status: '危急種',
    statusColor: 'warning',
    headerColor: '#1a6b36',
  },
  {
    emoji: '🐘',
    name: 'アフリカゾウ',
    scientific: 'Loxodonta africana',
    habitat: 'アフリカのサバンナ・森林',
    description: '陸上最大の動物。高い知性と社会性を持ち、長い象使いを活かして水や食料を探します。',
    status: '危急種',
    statusColor: 'warning',
    headerColor: '#795548',
  },
  {
    emoji: '🦒',
    name: 'キリン',
    scientific: 'Giraffa camelopardalis',
    habitat: 'アフリカのサバンナ',
    description: '世界一背の高い動物（最大5.8m）。長い首を活かして高い木の葉を食べます。',
    status: '軽度懸念',
    statusColor: 'success',
    headerColor: '#f57c00',
  },
  {
    emoji: '🦍',
    name: 'ニシゴリラ',
    scientific: 'Gorilla gorilla',
    habitat: 'アフリカの熱帯雨林',
    description: '人間に最も近い動物の一つ。高い知性を持ち、道具を使うことも。家族単位で穏やかに生活します。',
    status: '絶滅危惧種',
    statusColor: 'error',
    headerColor: '#4a148c',
  },
  {
    emoji: '🐼',
    name: 'ジャイアントパンダ',
    scientific: 'Ailuropoda melanoleuca',
    habitat: '中国の竹林地帯',
    description: '1日12〜38kgの竹を食べる大食い。白黒の模様は保護色とされています。中国の国宝的存在。',
    status: '危急種',
    statusColor: 'warning',
    headerColor: '#212121',
  },
  {
    emoji: '🐯',
    name: 'アムールトラ',
    scientific: 'Panthera tigris altaica',
    habitat: 'ロシア極東・中国東北部',
    description: '最大のトラの亜種。極寒の環境に適応した厚い毛皮と大きな体が特徴。絶滅の危機に瀕しています。',
    status: '絶滅危惧種',
    statusColor: 'error',
    headerColor: '#e65100',
  },
]

export default function MammalsPage() {
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>🦁 哺乳類</Title>
        <Text type="secondary">当園で飼育している哺乳類の動物たちをご紹介します。全45種類を飼育中。</Text>
      </div>

      <Row gutter={[20, 20]}>
        {animals.map((animal) => (
          <Col xs={24} sm={12} md={8} key={animal.name}>
            <Card
              hoverable
              style={{ borderRadius: 12, overflow: 'hidden', height: '100%' }}
              styles={{ body: { padding: 0 } }}
            >
              <div
                style={{
                  backgroundColor: animal.headerColor,
                  padding: '20px 0',
                  textAlign: 'center',
                  fontSize: 60,
                  lineHeight: 1.2,
                }}
              >
                {animal.emoji}
              </div>
              <div style={{ padding: '16px 20px 12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                  <Title level={5} style={{ margin: 0 }}>{animal.name}</Title>
                  <Tag color={animal.statusColor} style={{ margin: 0 }}>{animal.status}</Tag>
                </div>
                <Text type="secondary" italic style={{ fontSize: 12 }}>{animal.scientific}</Text>
                <div style={{ marginTop: 8, marginBottom: 8 }}>
                  <Text type="secondary" style={{ fontSize: 13 }}>📍 {animal.habitat}</Text>
                </div>
                <Paragraph style={{ fontSize: 13, marginBottom: 12 }}>{animal.description}</Paragraph>
                <Button type="default" size="small" style={{ borderRadius: 6 }}>詳細を見る</Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
