import { Outlet } from 'react-router-dom'

/** Fullscreen no-nav shell for TV/projector display mode */
export default function DisplayShell() {
  return (
    <div className="w-screen h-screen bg-gray-950 text-white overflow-hidden">
      <Outlet />
    </div>
  )
}
