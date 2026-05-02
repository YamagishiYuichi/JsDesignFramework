'use client'
import { useRouter } from 'next/navigation'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'

const stats = [
  { label: '総動物数', value: '245', unit: '頭', icon: '🐾', color: '#1a6b36' },
  { label: '飼育種類数', value: '89', unit: '種', icon: '📋', color: '#0288d1' },
  { label: '本日の来園者', value: '1,247', unit: '人', icon: '👥', color: '#f57c00' },
  { label: '飼育員', value: '42', unit: '名', icon: '👨‍🌾', color: '#7b1fa2' },
]

const categories = [
  { label: '哺乳類', path: '/animals/mammals', icon: '🦁', count: 45, color: '#ff9800', bg: '#fff8e1' },
  { label: '鳥類', path: '/animals/birds', icon: '🦜', count: 78, color: '#1976d2', bg: '#e3f2fd' },
  { label: '爬虫類', path: '/animals/reptiles', icon: '🐊', count: 34, color: '#388e3c', bg: '#e8f5e9' },
  { label: '水生動物', path: '/animals/aquatic', icon: '🐬', count: 56, color: '#0097a7', bg: '#e0f7fa' },
  { label: '園内マップ', path: '/facilities/map', icon: '🗺', count: null, color: '#7b1fa2', bg: '#f3e5f5' },
  { label: 'レストラン', path: '/facilities/restaurant', icon: '🍽', count: null, color: '#c62828', bg: '#ffebee' },
]

const news = [
  { date: '2025/05/05', text: 'こどもの日スペシャルイベント開催！入園無料デー', tag: 'イベント' },
  { date: '2025/05/03', text: '新しい仲間「ホッキョクグマ」が仲間入りしました', tag: 'お知らせ' },
  { date: '2025/04/28', text: 'ライオンの赤ちゃんが誕生しました🦁', tag: 'ニュース' },
  { date: '2025/04/20', text: 'ナイトZOO 夏季限定プログラムの予約受付開始', tag: 'イベント' },
]

export default function HomePage() {
  const router = useRouter()

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          ようこそ、Zoo Portal へ 🦁
        </Typography>
        <Typography variant="body1" color="text.secondary">
          本日の動物園の状況をご確認いただけます。2025年5月2日（金）
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((s) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={s.label}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'white',
                transition: 'box-shadow 0.2s',
                '&:hover': { boxShadow: 2 },
              }}
            >
              <Typography sx={{ fontSize: 36, lineHeight: 1, mb: 1 }}>{s.icon}</Typography>
              <Typography variant="h4" fontWeight="bold" sx={{ color: s.color, lineHeight: 1 }}>
                {s.value}
                <Typography component="span" variant="body1" color="text.secondary" sx={{ ml: 0.5 }}>
                  {s.unit}
                </Typography>
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {s.label}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Category Links */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            カテゴリー
          </Typography>
          <Grid container spacing={2}>
            {categories.map((cat) => (
              <Grid size={{ xs: 12, sm: 6 }} key={cat.path}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': { transform: 'translateY(-2px)', boxShadow: 3 },
                  }}
                >
                  <CardActionArea onClick={() => router.push(cat.path)} sx={{ p: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: 2,
                          bgcolor: cat.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 26,
                          flexShrink: 0,
                        }}
                      >
                        {cat.icon}
                      </Box>
                      <Box>
                        <Typography variant="h6" fontSize="1rem">
                          {cat.label}
                        </Typography>
                        {cat.count && (
                          <Chip
                            label={`${cat.count}種`}
                            size="small"
                            sx={{ mt: 0.25, height: 20, fontSize: 11, bgcolor: cat.bg, color: cat.color }}
                          />
                        )}
                      </Box>
                    </Box>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* News */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            お知らせ
          </Typography>
          <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'white' }}>
            {news.map((n, i) => (
              <Box key={i}>
                <Box sx={{ px: 2.5, py: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                    <Typography variant="caption" color="text.secondary">
                      {n.date}
                    </Typography>
                    <Chip label={n.tag} size="small" variant="outlined" sx={{ height: 20, fontSize: 10 }} />
                  </Box>
                  <Typography variant="body2">{n.text}</Typography>
                </Box>
                {i < news.length - 1 && <Divider />}
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
