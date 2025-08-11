import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import {
  HomeIcon,
  BarChartIcon,
  FileTextIcon,
  UsersIcon,
  BellIcon,
  SettingsIcon,
  LogOutIcon,
  XIcon,
  LayoutDashboardIcon,
  CalendarIcon,
} from 'lucide-react'



const Sidebar = ({ isOpen, setIsOpen }) => {
  const { logout } = useAuth()
  const location = useLocation()
  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: HomeIcon,
    },
    {
      name: 'Analytics Dashboard',
      href: '/dashboard/analytics',
      icon: BarChartIcon,
    },
    {
      name: 'Report Generation',
      href: '/dashboard/reports',
      icon: FileTextIcon,
    },
    {
      name: 'Team Collaboration',
      href: '/dashboard/team',
      icon: UsersIcon,
    },
    {
      name: 'Notifications',
      href: '/dashboard/notifications',
      icon: BellIcon,
    },
    {
      name: 'Calendar',
      href: '/dashboard/calendar',
      icon: BarChartIcon, // You can use any icon you like, e.g. BarChartIcon or another
},
    {
      name: 'Settings',
      href: '/dashboard/settings',
      icon: SettingsIcon,
    },
  ]
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                
                 <img
                    src="https://media.licdn.com/dms/image/v2/C510BAQHfQKpuLSdqNg/company-logo_200_200/company-logo_200_200/0/1630586201186/sasianet_logo?e=2147483647&v=beta&t=vmilTdxq2b5WpgoEWG-i-pEoYQtggYXdajTuDW7BDjg" 
                    alt="Logo"
                    className="h-10 w-10 mr-2"   // height & width of logo + margin
              />
                <span className="ml-2 text-lg font-bold text-blue-600 dark:text-blue-400">
                  Insight Assist
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span className="sr-only">Close sidebar</span>
              <XIcon size={20} />
            </button>
          </div>
          
          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${isActive ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-200' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`
                  }
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 ${isActive ? 'text-blue-500 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}
                  />
                  {item.name}
                </NavLink>
              )
            })}
          </nav>
          
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={logout}
              className="flex items-center px-3 py-2.5 w-full text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <LogOutIcon className="mr-3 h-5 w-5 text-gray-500 dark:text-gray-400" />
              Sign out
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
export default Sidebar