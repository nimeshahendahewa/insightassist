import React, { useEffect, useState } from 'react'

const TeamMemberCard = ({ member }) => (
  <div className="bg-white rounded-lg shadow-md p-4 flex items-center mb-4">
    <img
      src={member.photo}
      alt={member.name}
      className="w-16 h-16 rounded-full object-cover mr-4"
    />
    <div>
      <h3 className="text-lg font-bold">{member.name}</h3>
      <p className="text-gray-600">{member.role}</p>
      <p className="text-gray-500 text-sm">{member.email}</p>
    </div>
  </div>
)

const OurTeam = () => {
  const [team, setTeam] = useState([])

  useEffect(() => {
    setTeam([
      {
        id: 1,
        name: "ABC",
        role: "Developer",
        email: "ABC@example.com",
        photo: "https://www.freeiconspng.com/uploads/am-a-19-year-old-multimedia-artist-student-from-manila--21.png"
      },
      {
        id: 2,
        name: "QWE",
        role: "Designer",
        email: "QWE@example.com",
        photo: "https://www.freeiconspng.com/uploads/am-a-19-year-old-multimedia-artist-student-from-manila--21.png"
      }
    ])
  }, [])

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Our Team</h2>
      {team.map(member => (
        <TeamMemberCard key={member.id} member={member} />
      ))}
    </div>
  )
}

export default OurTeam