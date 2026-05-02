'use client'
import { Row, Col, Card, Tag, Button, Typography } from 'antd'

const { Title, Text, Paragraph } = Typography

const animals = [
  { emoji: '🐊', name: 'ナイルワニ', scientific: 'Crocodylus niloticus', habitat: 'アフリカ・マダガスカル', description: '世界最大のワニの一種。噛む力は地球上の動物の中でも最強クラス。恐竜時代から生き残る「生きた化石」です。', status: '軽度懸念', statusColor: 'success', headerColor: '#33691e' },
  { emoji: '🦎', name: 'コモドオオトカゲ', scientific: 'Varanus komodoensis', habitat: 'インドネシアのコモド島', description: '世界最大のトカゲ（最大3m超）。毒腺と口内細菌を持ち、大型動物も倒せます。インドネシアの固有種です。', status: '絶滅危惧種', statusColor: 'error', headerColor: '#558b2f' },
  { emoji: '🐍', name: 'グリーンアナコンダ', scientific: 'Eunectes murinus', habitat: '南アメリカのアマゾン流域', description: '世界最重量のヘビ（最大250kg）。水中に潜み、獲物を締め付けて捕食します。毒はありません。', status: '軽度懸念', statusColor: 'success', headerColor: '#1b5e20' },
  { emoji: '🦎', name: 'パンサーカメレオン', scientific: 'Furcifer pardalis', habitat: 'マダガスカル', description: '鮮やかな色変わりで有名なカメレオン。感情・体温・光によって体色を変化させます。眼が独立して動きます。', status: '軽度懸念', statusColor: 'success', headerColor: '#827717' },
  { emoji: '🐢', name: 'アルダブラゾウガメ', scientific: 'Aldabrachelys gigantea', habitat: 'アルダブラ環礁（インド洋）', description: '世界最大の陸亀の一種。寿命は200年以上とも言われる長寿の動物。体重は最大360kgに達します。', status: '危急種', statusColor: 'warning', headerColor: '#4e342e' },
  { emoji: '🦎', name: 'グリーンイグアナ', scientific: 'Iguana iguana', habitat: '中央・南アメリカの熱帯雨林', description: '鮮やかな緑色の大型トカゲ。草食性で木登りが得意。のど下の大きなひだ（肉垂）が特徴的です。', status: '軽度懸念', statusColor: 'success', headerColor: '#2e7d32' },
]

export default function ReptilesPage() {
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>🐊 爬虫類</Title>
        <Text type="secondary">当園で飼育している爬虫類の動物たちをご紹介します。全34種類を飼育中。</Text>
      </div>
      <Row gutter={[20, 20]}>
        {animals.map((animal) => (
          <Col xs={24} sm={12} md={8} key={animal.name}>
            <Card hoverable style={{ borderRadius: 12, overflow: 'hidden', height: '100%' }} styles={{ body: { padding: 0 } }}>
              <div style={{ backgroundColor: animal.headerColor, padding: '20px 0', textAlign: 'center', fontSize: 60, lineHeight: 1.2 }}>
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
