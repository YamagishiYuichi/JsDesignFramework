'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
import ListItemIcon from '@mui/material/ListItemIcon'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LogoutIcon from '@mui/icons-material/Logout'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'

const navMenus = [
  {
    id: 'animals',
    label: '🐾 動物たち',
    items: [
      { label: '🦁 哺乳類', path: '/animals/mammals' },
      { label: '🦜 鳥類', path: '/animals/birds' },
      { label: '🐊 爬虫類', path: '/animals/reptiles' },
      { label: '🐬 水生動物', path: '/animals/aquatic' },
    ],
  },
  {
    id: 'facilities',
    label: '🏛 施設案内',
    items: [
      { label: '🗺 園内マップ', path: '/facilities/map' },
      { label: '🍽 レストラン', path: '/facilities/restaurant' },
    ],
  },
  {
    id: 'events',
    label: '🎉 イベント',
    items: [
      { label: '📅 イベントスケジュール', path: '/events/schedule' },
      { label: '⭐ 特別イベント', path: '/events/special' },
    ],
  },
]

type MenuAnchors = { [key: string]: HTMLElement | null }

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [anchors, setAnchors] = useState<MenuAnchors>({})
  const [userAnchor, setUserAnchor] = useState<HTMLElement | null>(null)

  const openMenu = (id: string, e: React.MouseEvent<HTMLElement>) => {
    setAnchors((prev) => ({ ...prev, [id]: e.currentTarget }))
  }
  const closeMenu = (id: string) => {
    setAnchors((prev) => ({ ...prev, [id]: null }))
  }
  const navigate = (id: string, path: string) => {
    closeMenu(id)
    router.push(path)
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.15)' }}>
        <Toolbar sx={{ gap: 1 }}>
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ cursor: 'pointer', mr: 3, whiteSpace: 'nowrap', letterSpacing: 0.5 }}
            onClick={() => router.push('/home')}
          >
            🦁 Zoo Portal
          </Typography>

          <Box sx={{ flexGrow: 1, display: 'flex', gap: 0.5 }}>
            {navMenus.map((menu) => (
              <div key={menu.id}>
                <Button
                  color="inherit"
                  endIcon={<KeyboardArrowDownIcon />}
                  onClick={(e) => openMenu(menu.id, e)}
                  sx={{
                    borderRadius: 2,
                    px: 1.5,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.12)' },
                  }}
                >
                  {menu.label}
                </Button>
                <Menu
                  anchorEl={anchors[menu.id]}
                  open={Boolean(anchors[menu.id])}
                  onClose={() => closeMenu(menu.id)}
                  slotProps={{
                    paper: { elevation: 4, sx: { mt: 1, borderRadius: 2, minWidth: 200 } },
                  }}
                  transformOrigin={{ horizontal: 'left', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
                >
                  {menu.items.map((item) => (
                    <MenuItem
                      key={item.path}
                      onClick={() => navigate(menu.id, item.path)}
                      sx={{ borderRadius: 1, mx: 0.5, my: 0.25 }}
                    >
                      {item.label}
                    </MenuItem>
                  ))}
                </Menu>
              </div>
            ))}
          </Box>

          <Button
            color="inherit"
            onClick={(e) => setUserAnchor(e.currentTarget)}
            sx={{ borderRadius: 2, gap: 1, px: 1.5 }}
          >
            <Avatar sx={{ width: 28, height: 28, bgcolor: 'secondary.main', fontSize: 12 }}>管</Avatar>
            <Typography variant="body2">管理者</Typography>
          </Button>
          <Menu
            anchorEl={userAnchor}
            open={Boolean(userAnchor)}
            onClose={() => setUserAnchor(null)}
            slotProps={{ paper: { elevation: 4, sx: { mt: 1, borderRadius: 2, minWidth: 180 } } }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <MenuItem sx={{ borderRadius: 1, mx: 0.5 }}>
              <ListItemIcon><AccountCircleIcon fontSize="small" /></ListItemIcon>
              プロフィール
            </MenuItem>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem
              onClick={() => { setUserAnchor(null); router.push('/login') }}
              sx={{ borderRadius: 1, mx: 0.5, color: 'error.main' }}
            >
              <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
              ログアウト
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
        {children}
      </Box>

      <Box
        component="footer"
        sx={{
          py: 2,
          textAlign: 'center',
          bgcolor: 'primary.main',
          color: 'rgba(255,255,255,0.7)',
        }}
      >
        <Typography variant="caption">© 2025 Zoo Portal — Material UI Demo</Typography>
      </Box>
    </Box>
  )
}
