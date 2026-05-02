'use client'
import { Row, Col, Card, Tag, Button, Typography } from 'antd'

const { Title, Text, Paragraph } = Typography

const animals = [
  { emoji: '🦈', name: 'ホオジロザメ', scientific: 'Carcharodon carcharias', habitat: '世界の温帯・亜熱帯海域', description: '海の頂点捕食者。電気感覚器「ロレンチーニ瓶」で獲物を感知します。体長は最大6m以上に達します。', status: '危急種', statusColor: 'warning', headerColor: '#01579b' },
  { emoji: '🐬', name: 'バンドウイルカ', scientific: 'Tursiops truncatus', habitat: '世界の温暖な海域', description: '高い知性と社会性を持つ哺乳類。複雑なコミュニケーション能力と問題解決能力で知られています。', status: '軽度懸念', statusColor: 'success', headerColor: '#0277bd' },
  { emoji: '🐙', name: 'マダコ', scientific: 'Octopus vulgaris', habitat: '世界の温暖な海域', description: '3つの心臓と青い血を持つ不思議な生き物。高い知性を持ち、体色を自在に変えて擬態します。', status: '軽度懸念', statusColor: 'success', headerColor: '#ad1457' },
  { emoji: '🦭', name: 'ゴマフアザラシ', scientific: 'Phoca largha', habitat: '北太平洋・北極海', description: '愛らしい斑点模様が特徴。「ごまちゃん」として人気の海の哺乳類。水中では時速27kmで泳げます。', status: '軽度懸念', statusColor: 'success', headerColor: '#546e7a' },
  { emoji: '🦦', name: 'ラッコ', scientific: 'Enhydra lutris', habitat: '北太平洋の沿岸', description: '石を使って貝を割る道具使用で有名。仰向けで浮かびながら食事するかわいらしい姿が人気です。', status: '絶滅危惧種', statusColor: 'error', headerColor: '#795548' },
  { emoji: '🪼', name: 'ミズクラゲ', scientific: 'Aurelia aurita', habitat: '世界の沿岸海域', description: '95%が水分でできた透明な体を持つ。刺胞でプランクトンを捕食します。幻想的な泳ぎが人気を集めます。', status: '軽度懸念', statusColor: 'success', headerColor: '#4a148c' },
]

export default function AquaticPage() {
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>🐬 水生動物</Title>
        <Text type="secondary">当園で飼育している水生動物たちをご紹介します。全56種類を飼育中。</Text>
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
