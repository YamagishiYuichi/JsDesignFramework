'use client'
import { Row, Col, Card, Tag, Button, Typography } from 'antd'

const { Title, Text, Paragraph } = Typography

const animals = [
  { emoji: '🦩', name: 'フラミンゴ', scientific: 'Phoenicopterus roseus', habitat: '南ヨーロッパ・アフリカ・アジア', description: 'ピンクの羽はカロテノイドを含む藻類や甲殻類を食べることで発色します。片足で立って休む行動が有名です。', status: '軽度懸念', statusColor: 'success', headerColor: '#e91e63' },
  { emoji: '🐧', name: 'コウテイペンギン', scientific: 'Aptenodytes forsteri', habitat: '南極', description: '世界最大のペンギン。マイナス60℃の極寒でも卵を温めます。飛べませんが水中では時速36kmで泳ぎます。', status: '軽度懸念', statusColor: 'success', headerColor: '#1565c0' },
  { emoji: '🦜', name: 'ヨウム', scientific: 'Psittacus erithacus', habitat: '西・中央アフリカの熱帯雨林', description: '非常に高い知性を持つインコ。人間の言葉を理解して話すことができ、5歳児程度の知能があるとされます。', status: '絶滅危惧種', statusColor: 'error', headerColor: '#388e3c' },
  { emoji: '🦅', name: 'ハクトウワシ', scientific: 'Haliaeetus leucocephalus', habitat: '北アメリカ', description: 'アメリカ合衆国の国鳥。翼開長は最大2.4m。時速160kmで急降下し、魚を爪でつかみ取ります。', status: '軽度懸念', statusColor: 'success', headerColor: '#37474f' },
  { emoji: '🦉', name: 'ワシミミズク', scientific: 'Bubo bubo', habitat: 'ユーラシア大陸の森・山岳', description: '世界最大のフクロウ。夜の狩人として知られ、真っ暗な中でも正確に獲物を捕えます。', status: '軽度懸念', statusColor: 'success', headerColor: '#6d4c41' },
  { emoji: '🐦', name: 'オオハシ', scientific: 'Ramphastos toco', habitat: '南アメリカの熱帯雨林', description: '体の大きさに不釣り合いな巨大なくちばしが特徴。カラフルな外見で「空飛ぶフルーツ」とも呼ばれます。', status: '軽度懸念', statusColor: 'success', headerColor: '#f9a825' },
]

export default function BirdsPage() {
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>🦜 鳥類</Title>
        <Text type="secondary">当園で飼育している鳥類の動物たちをご紹介します。全78種類を飼育中。</Text>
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
