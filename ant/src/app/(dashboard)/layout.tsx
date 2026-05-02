'use client'
import { useRouter } from 'next/navigation'
import { Layout, Menu, Avatar, Typography, Space, Dropdown } from 'antd'
import type { MenuProps } from 'antd'
import { UserOutlined, LogoutOutlined, ProfileOutlined } from '@ant-design/icons'

const { Header, Content, Footer } = Layout
const { Text } = Typography

const navItems: MenuProps['items'] = [
  {
    key: 'animals',
    label: '🐾 動物たち',
    children: [
      { key: '/animals/mammals', label: '🦁 哺乳類' },
      { key: '/animals/birds', label: '🦜 鳥類' },
      { key: '/animals/reptiles', label: '🐊 爬虫類' },
      { key: '/animals/aquatic', label: '🐬 水生動物' },
    ],
  },
  {
    key: 'facilities',
    label: '🏛 施設案内',
    children: [
      { key: '/facilities/map', label: '🗺 園内マップ' },
      { key: '/facilities/restaurant', label: '🍽 レストラン' },
    ],
  },
  {
    key: 'events',
    label: '🎉 イベント',
    children: [
      { key: '/events/schedule', label: '📅 イベントスケジュール' },
      { key: '/events/special', label: '⭐ 特別イベント' },
    ],
  },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  const userMenuItems: MenuProps['items'] = [
    { key: 'profile', label: 'プロフィール', icon: <ProfileOutlined /> },
    { type: 'divider' },
    {
      key: 'logout',
      label: 'ログアウト',
      icon: <LogoutOutlined />,
      danger: true,
      onClick: () => router.push('/login'),
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          backgroundColor: '#1a6b36',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          borderBottom: '1px solid rgba(255,255,255,0.15)',
        }}
      >
        <Typography.Title
          level={5}
          style={{
            color: 'white',
            margin: '0 32px 0 0',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            letterSpacing: 0.5,
          }}
          onClick={() => router.push('/home')}
        >
          🦁 Zoo Portal
        </Typography.Title>

        <Menu
          theme="dark"
          mode="horizontal"
          items={navItems}
          style={{
            flex: 1,
            backgroundColor: 'transparent',
            borderBottom: 'none',
            lineHeight: '64px',
          }}
          onClick={({ key }) => {
            if (key.startsWith('/')) router.push(key)
          }}
        />

        <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="bottomRight">
          <Space style={{ cursor: 'pointer', color: 'white' }}>
            <Avatar
              icon={<UserOutlined />}
              style={{ backgroundColor: '#f57c00' }}
            />
            <Text style={{ color: 'white', fontSize: 13 }}>管理者</Text>
          </Space>
        </Dropdown>
      </Header>

      <Content style={{ backgroundColor: '#f5f7f5' }}>
        {children}
      </Content>

      <Footer
        style={{
          textAlign: 'center',
          backgroundColor: '#1a6b36',
          color: 'rgba(255,255,255,0.7)',
          padding: '12px 24px',
          fontSize: 12,
        }}
      >
        © 2025 Zoo Portal — Ant Design Demo
      </Footer>
    </Layout>
  )
}
