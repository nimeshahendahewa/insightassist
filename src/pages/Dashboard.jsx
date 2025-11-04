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
import TeamActivities from '../components/TeamCollaboration/TeamActivities'
import UpcomingMeetings from '../components/TeamCollaboration/UpcomingMeetings'
import CollaborationSchedule from '../components/TeamCollaboration/CollaborationSchedule'
import Deadlines from '../components/TeamCollaboration/Deadlines'
import Chatbot from '../components/Chatbot'
import PerformanceReports from '../components/Report/PerformanceReports';
import FinancialReports from '../components/Report/FinancialReports';
import TeamReports from '../components/Report/TeamReports';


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
            
            <Route path="team-members" element={<TeamMembers />} />
            <Route path="active-projects" element={<ActiveProjects />} />
            <Route path="team-activities" element={<TeamActivities />} />
            <Route path="upcoming-meetings" element={<UpcomingMeetings />} />
            <Route path="collaboration-schedule" element={<CollaborationSchedule />} />
            <Route path="deadlines" element={<Deadlines />} />
            
            {/* Team-specific routes */}
            <Route path="teams/:teamId/team-members" element={<TeamMembers />} />
            <Route path="teams/:teamId/active-projects" element={<ActiveProjects />} />
            <Route path="teams/:teamId/team-activities" element={<TeamActivities />} />
            <Route path="teams/:teamId/upcoming-meetings" element={<UpcomingMeetings />} />
            <Route path="teams/:teamId/collaboration-schedule" element={<CollaborationSchedule />} />
            <Route path="teams/:teamId/deadlines" element={<Deadlines />} />
            
            <Route path="*" element={<Navigate to="/dashboard/analytics" replace />} />
            <Route path="reports/performance" element={<PerformanceReports />} />
            <Route path="reports/financial" element={<FinancialReports />} />
            <Route path="reports/team" element={<TeamReports />} />


          </Routes>
        </main>
        <Chatbot />
      </div>
    </div>
  )
}

export default Dashboard