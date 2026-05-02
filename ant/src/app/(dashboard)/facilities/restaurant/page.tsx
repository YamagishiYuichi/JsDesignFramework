'use client'
import { Row, Col, Card, Tag, Typography, Space, Divider, Alert } from 'antd'

const { Title, Text, Paragraph } = Typography

const menuItems = [
  { emoji: '🍔', name: 'ジャングルバーガー', price: '¥980', category: 'メイン', description: '当園特製ソースのジューシーバーガー。パティは国産牛100%使用。' },
  { emoji: '🍛', name: 'サバンナカレー', price: '¥850', category: 'メイン', description: 'スパイスたっぷりのアフリカン風カレー。辛さは3段階から選べます。' },
  { emoji: '🍱', name: 'どうぶつランチセット', price: '¥1,200', category: 'セット', description: 'お子様に大人気！動物の形のおにぎりと唐揚げのセット。' },
  { emoji: '🍜', name: 'ゾウのビッグラーメン', price: '¥900', category: 'メイン', description: '特大サイズのとんこつラーメン。ゾウの形をした器がかわいいと評判。' },
  { emoji: '🐼', name: 'パンダまんじゅう', price: '¥300', category: 'スイーツ', description: 'パンダをモチーフにした当園限定まんじゅう。あんこ・クリームの2種類。' },
  { emoji: '🦁', name: 'ライオンソフトクリーム', price: '¥450', category: 'スイーツ', description: 'ライオンの顔をかたどった特製ソフトクリーム。濃厚バニラ味。' },
  { emoji: '🥤', name: 'どうぶつジュース', price: '¥400', category: 'ドリンク', description: '旬のフルーツをたっぷり使った動物ラベルのボトルジュース。全8種。' },
  { emoji: '☕', name: 'サファリコーヒー', price: '¥350', category: 'ドリンク', description: '厳選豆を使ったこだわりのドリップコーヒー。テイクアウト可。' },
]

const categoryConfig: Record<string, { color: string; tagColor: string }> = {
  メイン: { color: '#1a6b36', tagColor: 'green' },
  セット: { color: '#0288d1', tagColor: 'blue' },
  スイーツ: { color: '#e91e63', tagColor: 'pink' },
  ドリンク: { color: '#f57c00', tagColor: 'orange' },
}

const categories = [...new Set(menuItems.map((m) => m.category))]

export default function RestaurantPage() {
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>🍽 レストラン</Title>
        <Text type="secondary">動物をモチーフにした楽しいメニューが揃っています。</Text>
      </div>

      <Alert
        message="📍 メインゲートから徒歩2分 ／ 営業時間 10:00〜17:00 ／ 現金・クレジットカード・電子マネー対応"
        type="info"
        showIcon={false}
        style={{ marginBottom: 24, borderRadius: 8 }}
      />

      {categories.map((cat) => (
        <div key={cat} style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 4, height: 22, backgroundColor: categoryConfig[cat].color, borderRadius: 2 }} />
            <Title level={5} style={{ margin: 0 }}>{cat}</Title>
          </div>
          <Row gutter={[12, 12]}>
            {menuItems
              .filter((m) => m.category === cat)
              .map((item) => (
                <Col xs={24} sm={12} key={item.name}>
                  <Card
                    hoverable
                    style={{ borderRadius: 10 }}
                    styles={{ body: { padding: '16px 20px' } }}
                  >
                    <Space size={14} align="start">
                      <span style={{ fontSize: 38, lineHeight: 1 }}>{item.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Text strong style={{ fontSize: 15 }}>{item.name}</Text>
                          <Text strong style={{ color: categoryConfig[cat].color, fontSize: 16 }}>{item.price}</Text>
                        </div>
                        <Text type="secondary" style={{ fontSize: 13 }}>{item.description}</Text>
                      </div>
                    </Space>
                  </Card>
                </Col>
              ))}
          </Row>
        </div>
      ))}
    </div>
  )
}
