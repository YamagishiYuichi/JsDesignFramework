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
    emoji: '🦩',
    name: 'フラミンゴ',
    scientific: 'Phoenicopterus roseus',
    habitat: '南ヨーロッパ・アフリカ・アジア',
    description: 'ピンクの羽はカロテノイドを含む藻類や甲殻類を食べることで発色します。片足で立って休む行動が有名です。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🐧',
    name: 'コウテイペンギン',
    scientific: 'Aptenodytes forsteri',
    habitat: '南極',
    description: '世界最大のペンギン。マイナス60℃の極寒でも卵を温めます。飛べませんが水中では時速36kmで泳ぎます。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🦜',
    name: 'ヨウム',
    scientific: 'Psittacus erithacus',
    habitat: '西・中央アフリカの熱帯雨林',
    description: '非常に高い知性を持つインコ。人間の言葉を理解して話すことができ、5歳児程度の知能があるとされます。',
    status: '絶滅危惧種',
    statusColor: 'error' as const,
  },
  {
    emoji: '🦅',
    name: 'ハクトウワシ',
    scientific: 'Haliaeetus leucocephalus',
    habitat: '北アメリカ',
    description: 'アメリカ合衆国の国鳥。翼開長は最大2.4m。時速160kmで急降下し、魚を爪でつかみ取ります。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🦉',
    name: 'ワシミミズク',
    scientific: 'Bubo bubo',
    habitat: 'ユーラシア大陸の森・山岳',
    description: '世界最大のフクロウ。夜の狩人として知られ、真っ暗な中でも正確に獲物を捕えます。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
  {
    emoji: '🐦',
    name: 'オオハシ',
    scientific: 'Ramphastos toco',
    habitat: '南アメリカの熱帯雨林',
    description: '体の大きさに不釣り合いな巨大なくちばしが特徴。カラフルな外見で「空飛ぶフルーツ」とも呼ばれます。',
    status: '軽度懸念',
    statusColor: 'success' as const,
  },
]

const statusColorMap = {
  '絶滅危惧種': '#d32f2f',
  '危急種': '#f57c00',
  '軽度懸念': '#388e3c',
}

export default function BirdsPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>🦜 鳥類</Typography>
        <Typography variant="body1" color="text.secondary">
          当園で飼育している鳥類の動物たちをご紹介します。全78種類を飼育中。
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
                  bgcolor: '#1565c0',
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
