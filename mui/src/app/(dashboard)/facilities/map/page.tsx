'use client'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid2'
import Chip from '@mui/material/Chip'

const zones = [
  {
    name: 'アフリカゾーン',
    icon: '🌍',
    color: '#ff9800',
    bg: '#fff8e1',
    border: '#ffb74d',
    animals: ['ライオン', 'ゾウ', 'キリン', 'チーター', 'シマウマ'],
    area: 'A棟・B棟',
  },
  {
    name: 'アジアゾーン',
    icon: '🌏',
    color: '#4caf50',
    bg: '#e8f5e9',
    border: '#81c784',
    animals: ['パンダ', 'アムールトラ', 'オランウータン', 'インドゾウ'],
    area: 'C棟',
  },
  {
    name: '水族館',
    icon: '🐬',
    color: '#0288d1',
    bg: '#e1f5fe',
    border: '#4fc3f7',
    animals: ['サメ', 'イルカ', 'タコ', 'クラゲ', 'アザラシ'],
    area: 'D棟',
  },
  {
    name: '鳥類ゾーン',
    icon: '🦜',
    color: '#7b1fa2',
    bg: '#f3e5f5',
    border: '#ce93d8',
    animals: ['フラミンゴ', 'ペンギン', 'フクロウ', 'ワシ', 'オウム'],
    area: 'E棟',
  },
  {
    name: '爬虫類館',
    icon: '🐊',
    color: '#5d4037',
    bg: '#efebe9',
    border: '#a1887f',
    animals: ['ワニ', 'コモドオオトカゲ', 'アナコンダ', 'カメレオン', 'カメ'],
    area: 'F棟',
  },
  {
    name: 'こどもの動物園',
    icon: '🐰',
    color: '#e91e63',
    bg: '#fce4ec',
    border: '#f48fb1',
    animals: ['ウサギ', 'モルモット', 'ヤギ', 'ヒツジ', 'ミニブタ'],
    area: 'G棟',
  },
]

const facilities = [
  { name: 'レストラン', icon: '🍽', location: 'メインゲート近く' },
  { name: '土産物店', icon: '🛍', location: '出口付近' },
  { name: '授乳室', icon: '👶', location: '各ゾーン内' },
  { name: '救護室', icon: '🏥', location: '管理棟' },
  { name: 'ATM', icon: '💳', location: 'メインゲート' },
  { name: '駐車場', icon: '🚗', location: '正面・裏口' },
]

export default function MapPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>🗺 園内マップ</Typography>
        <Typography variant="body1" color="text.secondary">
          各ゾーンの場所と飼育動物をご確認いただけます。
        </Typography>
      </Box>

      {/* Visual Map */}
      <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>ゾーンマップ</Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 1fr)',
            gap: 2,
            minHeight: 300,
          }}
        >
          {zones.map((zone) => (
            <Box
              key={zone.name}
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: zone.bg,
                border: `2px solid ${zone.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 0.5,
                transition: 'transform 0.2s',
                cursor: 'default',
                '&:hover': { transform: 'scale(1.02)' },
              }}
            >
              <Typography variant="subtitle2" fontWeight="bold" sx={{ color: zone.color }}>
                {zone.icon} {zone.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">{zone.area}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 0.5 }}>
                {zone.animals.slice(0, 3).map((a) => (
                  <Chip
                    key={a}
                    label={a}
                    size="small"
                    sx={{ fontSize: 10, height: 18, bgcolor: zone.color + '25', color: zone.color }}
                  />
                ))}
                {zone.animals.length > 3 && (
                  <Chip
                    label={`+${zone.animals.length - 3}`}
                    size="small"
                    sx={{ fontSize: 10, height: 18 }}
                  />
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Paper>

      {/* Facilities */}
      <Typography variant="h6" sx={{ mb: 2 }}>施設一覧</Typography>
      <Grid container spacing={2}>
        {facilities.map((f) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={f.name}>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Typography sx={{ fontSize: 28 }}>{f.icon}</Typography>
              <Box>
                <Typography variant="subtitle2" fontWeight="bold">{f.name}</Typography>
                <Typography variant="caption" color="text.secondary">{f.location}</Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
