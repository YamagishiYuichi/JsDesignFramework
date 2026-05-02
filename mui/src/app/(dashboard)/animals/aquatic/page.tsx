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
    emoji: '🦈',
    name: 'ホオジロザメ',
    scientific: 'Carcharodon carcharias',
    habitat: '世界の温帯・亜熱帯海域',
    description: '海の頂点捕食者。電気感覚器「ロレンチーニ瓶」で獲物を感知します。体長は最大6m以上に達します。',
    status: '危急種',
    statusColor: 'warning' as const,
  },
  {
    emoji: '🐬',
    name: 'バンドウイルカ',
    scientific: 'Tursiops truncatus',
    habitat: '世界の温暖な海域',
    description: '高い知性と社会性を持つ哺乳類。複雑なコミュニケーション能力と問題解決能力で知られています。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🐙',
    name: 'マダコ',
    scientific: 'Octopus vulgaris',
    habitat: '世界の温暖な海域',
    description: '3つの心臓と青い血を持つ不思議な生き物。高い知性を持ち、体色を自在に変えて擬態します。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🦭',
    name: 'ゴマフアザラシ',
    scientific: 'Phoca largha',
    habitat: '北太平洋・北極海',
    description: '愛らしい斑点模様が特徴。「ごまちゃん」として人気の海の哺乳類。水中では時速27kmで泳げます。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🦦',
    name: 'ラッコ',
    scientific: 'Enhydra lutris',
    habitat: '北太平洋の沿岸',
    description: '石を使って貝を割る道具使用で有名。仰向けで浮かびながら食事するかわいらしい姿が人気です。',
    status: '絶滅危惧種',
    statusColor: 'error' as const,
  },
  {
    emoji: '🪼',
    name: 'ミズクラゲ',
    scientific: 'Aurelia aurita',
    habitat: '世界の沿岸海域',
    description: '95%が水分でできた透明な体を持つ。刺胞でプランクトンを捕食します。幻想的な泳ぎが人気を集めます。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
]

const statusColorMap = {
  '絶滅危惧種': '#d32f2f',
  '危急種': '#f57c00',
  '軽度懸念': '#388e3c',
}

export default function AquaticPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>🐬 水生動物</Typography>
        <Typography variant="body1" color="text.secondary">
          当園で飼育している水生動物たちをご紹介します。全56種類を飼育中。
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
                  bgcolor: '#0277bd',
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
                <Typography variant="body2">{animal.description}</Typography>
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
