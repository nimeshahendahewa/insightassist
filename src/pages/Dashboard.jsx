import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Analytics from '../components/dashboard/Analytics'
import Reports from '../components/dashboard/Reports'
import TeamCollaboration from '../components/dashboard/TeamCollaboration'
import Settings from '../components/dashboard/Settings'
import Notifications from '../components/dashboard/Notifications'
import Header from '../components/Header'
import Calendar from '../components/dashboard/Calender'
import TeamMembers from '../components/TeamCollaboration/TeamMembers'
import ActiveProjects from '../components/TeamCollaboration/ActiveProjects'

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Routes>
            <Route path="analytics" element={<Analytics />} />
            <Route path="reports" element={<Reports />} />
            <Route path="team" element={<TeamCollaboration />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
            
            {/* Team Collaboration Routes */}
            <Route path="team-members" element={<TeamMembers />} />
            <Route path="active-projects" element={<ActiveProjects />} />
            
            {/* Team-specific routes */}
            <Route path="teams/:teamId/team-members" element={<TeamMembers />} />
            <Route path="teams/:teamId/active-projects" element={<ActiveProjects />} />
            <Route path="teams/:teamId/team-activities" element={<div>Team Activities</div>} />
            <Route path="teams/:teamId/upcoming-meetings" element={<div>Upcoming Meetings</div>} />
            <Route path="teams/:teamId/collaboration-schedule" element={<div>Collaboration Schedule</div>} />
            <Route path="teams/:teamId/deadlines" element={<div>Deadlines</div>} />
            
            <Route path="*" element={<Navigate to="/dashboard/analytics" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default Dashboard