
import { useEffect, useState } from "react"
import { Outlet, useLocation } from "react-router-dom"
import Header from "../components/Header"
import Sidebar from "../components/Sidebar"

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location])
  useEffect(() => {
    // Check screen size on initial load
    const mediaQuery = window.matchMedia("(min-width: 768px)") // md breakpoint
    setSidebarOpen(mediaQuery.matches) // true if screen width >= 768px, false otherwise

    // Add listener for screen size changes
    const handleResize = (event) => {
      setSidebarOpen(event.matches)
    }
    mediaQuery.addEventListener("change", handleResize)

    // Cleanup listener on unmount
    return () => {
      mediaQuery.removeEventListener("change", handleResize)
    }
  }, [])
  return (
    <div className="min-h-screen bg-primary text-white">
      {/* Fixed Header */}
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex">
        {/* Responsive Sidebar */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Main Content Area */}
        <main
          className={`flex-1 mt-16 overflow-y-auto transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : "lg:ml-16"
            }`}
        >
          <Outlet />
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}

export default MainLayout
