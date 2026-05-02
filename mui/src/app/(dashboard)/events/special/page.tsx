'use client'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'

const specialEvents = [
  {
    emoji: '🌙',
    name: 'ナイトZOO 〜夜の動物たちの世界〜',
    period: '2025年6月〜8月 毎週土曜 18:00〜20:00',
    description: '閉園後の特別開園。夜行性動物の生き生きとした姿を観察できる夏季限定の特別イベント。幻想的な夜の動物園をお楽しみください。',
    price: '¥2,500（別途入園料）',
    tag: '夏季限定',
    tagColor: '#9c27b0',
    capacity: '定員100名・要予約',
  },
  {
    emoji: '🔍',
    name: 'バックヤードツアー',
    period: '毎月第1・第3日曜 10:00〜11:30',
    description: '飼育員と一緒に普段は立入禁止のバックヤードを見学。動物の食事準備・健康管理・医療の様子をご覧いただけます。',
    price: '¥3,000（入園料別）',
    tag: '要予約',
    tagColor: '#f57c00',
    capacity: '定員20名・要予約',
  },
  {
    emoji: '🐰',
    name: 'ふれあい動物体験',
    period: '毎週土日祝 11:00〜12:00 / 14:00〜15:00',
    description: 'ウサギ・モルモット・ヤギ・ヒツジなどの小動物に直接触れることができる体験コーナー。お子様に大変人気のイベントです。',
    price: '無料（入園料のみ）',
    tag: '無料',
    tagColor: '#388e3c',
    capacity: '先着30名（当日受付）',
  },
  {
    emoji: '📸',
    name: '動物写真撮影会',
    period: '年4回開催（3月・6月・9月・12月）',
    description: '飼育員立ち会いのもと、お気に入りの動物の近くで記念撮影ができる特別イベント。プロカメラマンによる撮影アドバイスもあります。',
    price: '¥1,500（1組）',
    tag: '人気',
    tagColor: '#d32f2f',
    capacity: '定員15組・要予約',
  },
  {
    emoji: '🎓',
    name: '飼育員のお仕事体験',
    period: '春・夏・冬休み期間中',
    description: '小学生対象の飼育員体験プログラム。動物の餌やり・清掃・健康チェックなど、飼育員の一日を体験できます。',
    price: '¥2,000',
    tag: '教育',
    tagColor: '#0288d1',
    capacity: '定員10名・要予約',
  },
  {
    emoji: '🌸',
    name: 'ZOO ウェディング',
    period: '通年（要相談）',
    description: '動物たちに囲まれた特別な結婚式・記念撮影ができる、世界でひとつだけのウェディングプラン。詳細はお問い合わせください。',
    price: '¥150,000〜',
    tag: '特別',
    tagColor: '#c2185b',
    capacity: '完全予約制',
  },
]

export default function SpecialEventsPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>⭐ 特別イベント</Typography>
        <Typography variant="body1" color="text.secondary">
          動物園ならではの特別な体験をご提供しています。ご予約・お問い合わせはお気軽にどうぞ。
        </Typography>
      </Box>

      <Paper elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 3, bgcolor: '#e8f5e9' }}>
        <Typography variant="body2">
          📞 予約・お問い合わせ：050-XXXX-XXXX（9:00〜17:00 年中無休）／
          📧 info@zooportal.example.jp
        </Typography>
      </Paper>

      <Grid container spacing={3}>
        {specialEvents.map((event) => (
          <Grid size={{ xs: 12, md: 6 }} key={event.name}>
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
                '&:hover': { transform: 'translateY(-2px)', boxShadow: 4 },
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Typography sx={{ fontSize: 40, lineHeight: 1 }}>{event.emoji}</Typography>
                    <Typography variant="h6" sx={{ lineHeight: 1.3 }}>
                      {event.name}
                    </Typography>
                  </Box>
                  <Chip
                    label={event.tag}
                    size="small"
                    sx={{ bgcolor: event.tagColor + '20', color: event.tagColor, fontWeight: 700, flexShrink: 0 }}
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, mb: 2 }}>
                  <Typography variant="body2">
                    📅 <strong>開催期間：</strong>{event.period}
                  </Typography>
                  <Typography variant="body2">
                    💰 <strong>料金：</strong>{event.price}
                  </Typography>
                  <Typography variant="body2">
                    👥 <strong>定員：</strong>{event.capacity}
                  </Typography>
                </Box>

                <Typography variant="body2" color="text.secondary">
                  {event.description}
                </Typography>
              </CardContent>
              <Box sx={{ px: 2, pb: 2, display: 'flex', gap: 1 }}>
                <Button size="small" variant="contained" sx={{ borderRadius: 2 }}>
                  予約する
                </Button>
                <Button size="small" variant="outlined" sx={{ borderRadius: 2 }}>
                  詳細を見る
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
