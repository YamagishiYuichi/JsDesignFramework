'use client'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'

const events = [
  { date: '5/3', day: '土', name: 'ライオンの餌やりショー', time: '11:00 / 15:00', location: 'アフリカゾーン', type: '餌やり', color: '#f57c00' },
  { date: '5/3', day: '土', name: 'ペンギンのお散歩タイム', time: '10:30', location: '鳥類ゾーン', type: 'ショー', color: '#1565c0' },
  { date: '5/4', day: '日', name: 'ゾウの水浴び見学', time: '13:00', location: 'アジアゾーン', type: '見学', color: '#388e3c' },
  { date: '5/4', day: '日', name: 'バードショー', time: '11:00 / 14:00', location: '鳥類ゾーン', type: 'ショー', color: '#1565c0' },
  { date: '5/5', day: '月祝', name: 'こどもの日スペシャル 入園無料', time: '終日', location: '全園', type: 'イベント', color: '#e91e63' },
  { date: '5/10', day: '土', name: 'ヘビの触れ合い体験', time: '10:00 / 13:00', location: '爬虫類館', type: '体験', color: '#5d4037' },
  { date: '5/11', day: '日', name: 'イルカのトレーニング見学', time: '14:00', location: '水族館', type: '見学', color: '#0277bd' },
  { date: '5/17', day: '土', name: 'キリンへの餌やり体験', time: '10:30 / 14:30', location: 'アフリカゾーン', type: '体験', color: '#f57c00' },
  { date: '5/24', day: '土', name: 'こどもの動物園 ふれあいタイム', time: '11:00〜15:00', location: 'こどもの動物園', type: '体験', color: '#c2185b' },
  { date: '5/31', day: '土', name: 'ナイトZOO プレビュー', time: '17:00〜19:00', location: '全園', type: '特別', color: '#4a148c' },
]

const typeColors: Record<string, string> = {
  餌やり: '#ff9800',
  ショー: '#2196f3',
  見学: '#4caf50',
  体験: '#9c27b0',
  イベント: '#e91e63',
  特別: '#673ab7',
}

export default function SchedulePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>📅 イベントスケジュール</Typography>
        <Typography variant="body1" color="text.secondary">
          5月のイベントスケジュールです。各イベントの詳細はお問い合わせください。
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
        {Object.entries(typeColors).map(([type, color]) => (
          <Chip
            key={type}
            label={type}
            size="small"
            sx={{ bgcolor: color + '20', color: color, fontWeight: 600 }}
          />
        ))}
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'primary.main' }}>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>日付</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>イベント名</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>時間</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>場所</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>種別</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {events.map((event, i) => (
              <TableRow
                key={i}
                sx={{
                  '&:nth-of-type(even)': { bgcolor: 'grey.50' },
                  '&:hover': { bgcolor: 'primary.50' },
                  transition: 'background-color 0.15s',
                }}
              >
                <TableCell>
                  <Box>
                    <Typography variant="body2" fontWeight="bold">{event.date}</Typography>
                    <Typography variant="caption" color="text.secondary">（{event.day}）</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={500}>{event.name}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{event.time}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{event.location}</Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={event.type}
                    size="small"
                    sx={{
                      bgcolor: typeColors[event.type] + '20',
                      color: typeColors[event.type],
                      fontWeight: 600,
                      fontSize: 11,
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  )
}
