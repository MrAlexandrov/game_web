import { createBrowserRouter } from 'react-router-dom'
import AppShell from '@/components/Layout/AppShell'
import DisplayShell from '@/components/Layout/DisplayShell'

import Home from '@/pages/Home'
import Lobby from '@/pages/Lobby'
import PlayerView from '@/pages/Game/PlayerView'
import SpectatorView from '@/pages/Game/SpectatorView'
import GameResults from '@/pages/Game/Results'
import DisplayPage from '@/pages/Display'
import AdminDashboard from '@/pages/Admin'
import ContentManager from '@/pages/Admin/ContentManager'
import PackDetail from '@/pages/Admin/ContentManager/PackDetail'
import GameControl from '@/pages/Admin/GameControl'
import ActiveGame from '@/pages/Admin/GameControl/ActiveGame'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/lobby/:gameId', element: <Lobby /> },
      { path: '/game/:gameId/player', element: <PlayerView /> },
      { path: '/game/:gameId/spectator', element: <SpectatorView /> },
      { path: '/game/:gameId/results', element: <GameResults /> },
      { path: '/admin', element: <AdminDashboard /> },
      { path: '/admin/content', element: <ContentManager /> },
      { path: '/admin/content/:packId', element: <PackDetail /> },
      { path: '/admin/game', element: <GameControl /> },
      { path: '/admin/game/:gameId', element: <ActiveGame /> },
    ],
  },
  {
    element: <DisplayShell />,
    children: [
      { path: '/display/:gameId', element: <DisplayPage /> },
    ],
  },
])
