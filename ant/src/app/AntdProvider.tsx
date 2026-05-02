'use client'
import { ConfigProvider } from 'antd'
import jaJP from 'antd/locale/ja_JP'

export default function AntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      locale={jaJP}
      theme={{
        token: {
          colorPrimary: '#1a6b36',
          colorSuccess: '#52c41a',
          colorWarning: '#fa8c16',
          colorError: '#ff4d4f',
          borderRadius: 8,
          fontFamily: '"Roboto", "Helvetica Neue", Arial, sans-serif',
        },
        components: {
          Button: { fontWeight: 600 },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
