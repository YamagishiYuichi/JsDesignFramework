'use client'
import { useRouter } from 'next/navigation'
import { Form, Input, Button, Card, Typography, Space, Alert } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

export default function LoginPage() {
  const router = useRouter()

  const onFinish = () => {
    router.push('/home')
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1a3c28 0%, #1a6b36 50%, #4caf50 100%)',
      }}
    >
      <Card
        style={{ width: 420, borderRadius: 16, boxShadow: '0 24px 64px rgba(0,0,0,0.35)' }}
        styles={{ body: { padding: '40px 48px' } }}
      >
        <Space direction="vertical" style={{ width: '100%' }} align="center" size={4}>
          <div style={{ fontSize: 64, lineHeight: 1 }}>🦁</div>
          <Title level={4} style={{ margin: 0, color: '#1a6b36' }}>
            Zoo Portal
          </Title>
          <Text type="secondary">動物園管理システム — Ant Design</Text>
        </Space>

        <Form
          onFinish={onFinish}
          layout="vertical"
          style={{ marginTop: 28 }}
          initialValues={{ email: 'demo@zoo.jp', password: 'demo1234' }}
        >
          <Form.Item name="email" rules={[{ required: true, message: 'メールアドレスを入力してください' }]}>
            <Input prefix={<UserOutlined />} placeholder="メールアドレス" size="large" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: 'パスワードを入力してください' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="パスワード" size="large" />
          </Form.Item>
          <Form.Item style={{ marginBottom: 8 }}>
            <Button type="primary" htmlType="submit" block size="large" style={{ borderRadius: 8, height: 48 }}>
              ログイン
            </Button>
          </Form.Item>
          <Text type="secondary" style={{ display: 'block', textAlign: 'center', fontSize: 12 }}>
            デモ用: demo@zoo.jp / demo1234
          </Text>
        </Form>
      </Card>
    </div>
  )
}
