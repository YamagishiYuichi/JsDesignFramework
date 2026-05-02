'use client'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Divider from '@mui/material/Divider'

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

const categoryColors: Record<string, string> = {
  メイン: '#1a6b36',
  セット: '#0288d1',
  スイーツ: '#e91e63',
  ドリンク: '#f57c00',
}

const categories = [...new Set(menuItems.map((m) => m.category))]

export default function RestaurantPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>🍽 レストラン</Typography>
        <Typography variant="body1" color="text.secondary">
          Zoo Portal レストランのメニューをご紹介します。動物をモチーフにした楽しいメニューが揃っています。
        </Typography>
      </Box>

      <Paper elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 3, bgcolor: '#fff8e1' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="body2" fontWeight="bold">📍 場所：</Typography>
          <Typography variant="body2">メインゲートから徒歩2分 / 営業時間 10:00 〜 17:00</Typography>
          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
          <Typography variant="body2" fontWeight="bold">💳 支払い：</Typography>
          <Typography variant="body2">現金・クレジットカード・電子マネー対応</Typography>
        </Box>
      </Paper>

      {categories.map((cat) => (
        <Box key={cat} sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ width: 4, height: 24, bgcolor: categoryColors[cat], borderRadius: 1 }} />
            <Typography variant="h6">{cat}</Typography>
          </Box>
          <Grid container spacing={2}>
            {menuItems
              .filter((m) => m.category === cat)
              .map((item) => (
                <Grid size={{ xs: 12, sm: 6, md: 6 }} key={item.name}>
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: 3,
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'box-shadow 0.2s',
                      '&:hover': { boxShadow: 3 },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Typography sx={{ fontSize: 40, lineHeight: 1 }}>{item.emoji}</Typography>
                        <Box sx={{ flexGrow: 1 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="subtitle1" fontWeight="bold">{item.name}</Typography>
                            <Typography variant="h6" color="primary.main" fontWeight="bold">
                              {item.price}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                            {item.description}
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
          </Grid>
        </Box>
      ))}
    </Container>
  )
}
