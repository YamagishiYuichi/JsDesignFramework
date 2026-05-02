'use client'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

const animals = [
  {
    emoji: '🦁',
    name: 'ライオン',
    scientific: 'Panthera leo',
    habitat: 'アフリカのサバンナ',
    description: '百獣の王として知られるライオン。群れで生活し、メスが主に狩りを担当します。雄のたてがみが特徴的です。',
    status: '危急種',
    statusColor: 'warning' as const,
  },
  {
    emoji: '🐘',
    name: 'アフリカゾウ',
    scientific: 'Loxodonta africana',
    habitat: 'アフリカのサバンナ・森林',
    description: '陸上最大の動物。高い知性と社会性を持ち、長い象使いを活かして水や食料を探します。',
    status: '危急種',
    statusColor: 'warning' as const,
  },
  {
    emoji: '🦒',
    name: 'キリン',
    scientific: 'Giraffa camelopardalis',
    habitat: 'アフリカのサバンナ',
    description: '世界一背の高い動物（最大5.8m）。長い首を活かして高い木の葉を食べます。心臓も巨大です。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🦍',
    name: 'ニシゴリラ',
    scientific: 'Gorilla gorilla',
    habitat: 'アフリカの熱帯雨林',
    description: '人間に最も近い動物の一つ。高い知性を持ち、道具を使うことも。家族単位で穏やかに生活します。',
    status: '絶滅危惧種',
    statusColor: 'error' as const,
  },
  {
    emoji: '🐼',
    name: 'ジャイアントパンダ',
    scientific: 'Ailuropoda melanoleuca',
    habitat: '中国の竹林地帯',
    description: '1日12〜38kgの竹を食べる大食い。白黒の模様は保護色とされています。中国の国宝的存在です。',
    status: '危急種',
    statusColor: 'warning' as const,
  },
  {
    emoji: '🐯',
    name: 'アムールトラ',
    scientific: 'Panthera tigris altaica',
    habitat: 'ロシア極東・中国東北部',
    description: '最大のトラの亜種。極寒の環境に適応した厚い毛皮と大きな体が特徴。絶滅の危機に瀕しています。',
    status: '絶滅危惧種',
    statusColor: 'error' as const,
  },
]

const statusColorMap = {
  '絶滅危惧種': '#d32f2f',
  '危急種': '#f57c00',
  '軽度懸念': '#388e3c',
}

export default function MammalsPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>🦁 哺乳類</Typography>
        <Typography variant="body1" color="text.secondary">
          当園で飼育している哺乳類の動物たちをご紹介します。全45種類を飼育中。
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {animals.map((animal) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={animal.name}>
            <Card
              elevation={0}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
              }}
            >
              <Box
                sx={{
                  p: 3,
                  textAlign: 'center',
                  bgcolor: 'primary.main',
                  borderRadius: '12px 12px 0 0',
                  fontSize: 60,
                  lineHeight: 1.2,
                }}
              >
                {animal.emoji}
              </Box>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                  <Typography variant="h6">{animal.name}</Typography>
                  <Chip
                    label={animal.status}
                    size="small"
                    sx={{
                      bgcolor: statusColorMap[animal.status as keyof typeof statusColorMap] + '20',
                      color: statusColorMap[animal.status as keyof typeof statusColorMap],
                      fontWeight: 600,
                      fontSize: 11,
                    }}
                  />
                </Box>
                <Typography variant="caption" color="text.secondary" fontStyle="italic" display="block" sx={{ mb: 1 }}>
                  {animal.scientific}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  📍 {animal.habitat}
                </Typography>
                <Typography variant="body2" color="text.primary">
                  {animal.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2 }}>
                <Button size="small" variant="outlined" color="primary" sx={{ borderRadius: 2 }}>
                  詳細を見る
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
