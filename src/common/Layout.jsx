import { useState } from "react"
import Header from "./Header"
import Sidebar from "./Sidebar"
import Footer from "./Footer"
import { Outlet } from "react-router"


export default function MainLayout() {

  const [open, setOpen] = useState(false)

  const toggleSidebar = () => setOpen(!open)
  const closeSidebar = () => setOpen(false)

  return (
    <div className="min-h-screen flex flex-col">

      {/* HEADER */}
      <Header toggleSidebar={toggleSidebar} />

      <div className="flex flex-1">

        {/* SIDEBAR */}
        <Sidebar  open={open} closeSidebar={closeSidebar} />
        {/* MAIN CONTENT */}
        <main className="flex-1 py-6 bg-gray-100 overflow-y-auto">
          <Outlet />
        </main>

      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  )
}
