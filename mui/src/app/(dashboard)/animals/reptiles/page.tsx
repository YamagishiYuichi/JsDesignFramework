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
    emoji: '🐊',
    name: 'ナイルワニ',
    scientific: 'Crocodylus niloticus',
    habitat: 'アフリカ・マダガスカル',
    description: '世界最大のワニの一種。噛む力は地球上の動物の中でも最強クラス。恐竜時代から生き残る「生きた化石」です。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🦎',
    name: 'コモドオオトカゲ',
    scientific: 'Varanus komodoensis',
    habitat: 'インドネシアのコモド島',
    description: '世界最大のトカゲ（最大3m超）。毒腺と口内細菌を持ち、大型動物も倒せます。インドネシアの固有種です。',
    status: '絶滅危惧種',
    statusColor: 'error' as const,
  },
  {
    emoji: '🐍',
    name: 'グリーンアナコンダ',
    scientific: 'Eunectes murinus',
    habitat: '南アメリカのアマゾン流域',
    description: '世界最重量のヘビ（最大250kg）。水中に潜み、獲物を締め付けて捕食します。毒はありません。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🦎',
    name: 'パンサーカメレオン',
    scientific: 'Furcifer pardalis',
    habitat: 'マダガスカル',
    description: '鮮やかな色変わりで有名なカメレオン。感情・体温・光によって体色を変化させます。眼が独立して動きます。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🐢',
    name: 'アルダブラゾウガメ',
    scientific: 'Aldabrachelys gigantea',
    habitat: 'アルダブラ環礁（インド洋）',
    description: '世界最大の陸亀の一種。寿命は200年以上とも言われる長寿の動物。体重は最大360kgに達します。',
    status: '危急種',
    statusColor: 'warning' as const,
  },
  {
    emoji: '🦎',
    name: 'グリーンイグアナ',
    scientific: 'Iguana iguana',
    habitat: '中央・南アメリカの熱帯雨林',
    description: '鮮やかな緑色の大型トカゲ。草食性で木登りが得意。のど下の大きなひだ（肉垂）が特徴的です。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
]

const statusColorMap = {
  '絶滅危惧種': '#d32f2f',
  '危急種': '#f57c00',
  '軽度懸念': '#388e3c',
}

export default function ReptilesPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>🐊 爬虫類</Typography>
        <Typography variant="body1" color="text.secondary">
          当園で飼育している爬虫類の動物たちをご紹介します。全34種類を飼育中。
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
                  bgcolor: '#2e7d32',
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
