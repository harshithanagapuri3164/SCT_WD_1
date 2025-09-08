import React from 'react'
import Navbar from '../components/Navbar.jsx'

export default function Services() {
    return (
        <div>
            <Navbar/>
            
    <div className="pt-24 px-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-12 text-center text-gray-900">
        Our Services
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-white shadow-lg rounded-xl">
          <h2 className="text-2xl font-semibold mb-4">Project Management</h2>
          <p className="text-gray-600">
            Stay organized with our powerful yet intuitive project management
            tools designed for startups.
          </p>
        </div>
        <div className="p-8 bg-white shadow-lg rounded-xl">
          <h2 className="text-2xl font-semibold mb-4">Team Collaboration</h2>
          <p className="text-gray-600">
            Enhance productivity with chat, file sharing, and real-time
            collaboration features.
          </p>
        </div>
        <div className="p-8 bg-white shadow-lg rounded-xl">
          <h2 className="text-2xl font-semibold mb-4">Data Analytics</h2>
          <p className="text-gray-600">
            Make informed decisions with dashboards, KPIs, and AI-driven
            insights.
          </p>
        </div>
      </div>
    </div>

        </div>
    )
}