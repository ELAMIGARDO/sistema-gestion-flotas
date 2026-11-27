import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

export default function MainLayout() {
  return <div className="app-shell"><Sidebar /><div className="workspace"><Header /><main className="page-content"><Outlet /></main></div></div>
}
