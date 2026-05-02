'use client'
import { Table, Tag, Typography, Card, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { Title, Text } = Typography

interface Event {
  key: number
  date: string
  day: string
  name: string
  time: string
  location: string
  type: string
}

const events: Event[] = [
  { key: 1, date: '5/3', day: '土', name: 'ライオンの餌やりショー', time: '11:00 / 15:00', location: 'アフリカゾーン', type: '餌やり' },
  { key: 2, date: '5/3', day: '土', name: 'ペンギンのお散歩タイム', time: '10:30', location: '鳥類ゾーン', type: 'ショー' },
  { key: 3, date: '5/4', day: '日', name: 'ゾウの水浴び見学', time: '13:00', location: 'アジアゾーン', type: '見学' },
  { key: 4, date: '5/4', day: '日', name: 'バードショー', time: '11:00 / 14:00', location: '鳥類ゾーン', type: 'ショー' },
  { key: 5, date: '5/5', day: '月祝', name: 'こどもの日スペシャル 入園無料', time: '終日', location: '全園', type: 'イベント' },
  { key: 6, date: '5/10', day: '土', name: 'ヘビの触れ合い体験', time: '10:00 / 13:00', location: '爬虫類館', type: '体験' },
  { key: 7, date: '5/11', day: '日', name: 'イルカのトレーニング見学', time: '14:00', location: '水族館', type: '見学' },
  { key: 8, date: '5/17', day: '土', name: 'キリンへの餌やり体験', time: '10:30 / 14:30', location: 'アフリカゾーン', type: '体験' },
  { key: 9, date: '5/24', day: '土', name: 'こどもの動物園 ふれあいタイム', time: '11:00〜15:00', location: 'こどもの動物園', type: '体験' },
  { key: 10, date: '5/31', day: '土', name: 'ナイトZOO プレビュー', time: '17:00〜19:00', location: '全園', type: '特別' },
]

const typeColorMap: Record<string, string> = {
  餌やり: 'orange',
  ショー: 'blue',
  見学: 'green',
  体験: 'purple',
  イベント: 'magenta',
  特別: 'gold',
}

const columns: ColumnsType<Event> = [
  {
    title: '日付',
    key: 'date',
    width: 90,
    render: (_, record) => (
      <div>
        <Text strong>{record.date}</Text>
        <div>
          <Text type="secondary" style={{ fontSize: 12 }}>（{record.day}）</Text>
        </div>
      </div>
    ),
  },
  {
    title: 'イベント名',
    dataIndex: 'name',
    key: 'name',
    render: (text) => <Text strong>{text}</Text>,
  },
  {
    title: '時間',
    dataIndex: 'time',
    key: 'time',
    width: 140,
  },
  {
    title: '場所',
    dataIndex: 'location',
    key: 'location',
    width: 160,
  },
  {
    title: '種別',
    dataIndex: 'type',
    key: 'type',
    width: 90,
    render: (type) => <Tag color={typeColorMap[type]}>{type}</Tag>,
  },
]

export default function SchedulePage() {
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <Title level={3} style={{ margin: 0 }}>📅 イベントスケジュール</Title>
        <Text type="secondary">5月のイベントスケジュールです。各イベントの詳細はお問い合わせください。</Text>
      </div>

      <Space wrap style={{ marginBottom: 16 }}>
        {Object.entries(typeColorMap).map(([type, color]) => (
          <Tag key={type} color={color}>{type}</Tag>
        ))}
      </Space>

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0, overflow: 'hidden' } }}>
        <Table
          columns={columns}
          dataSource={events}
          pagination={false}
          size="middle"
          rowHoverable
          style={{ borderRadius: 12, overflow: 'hidden' }}
        />
      </Card>
    </div>
  )
}
