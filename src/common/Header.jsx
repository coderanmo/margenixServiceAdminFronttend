export default function Header({ toggleSidebar }) {
  return (
    <header className="h-14 bg-slate-900 text-white flex items-center px-4 shadow-md">
      
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="text-2xl md:hidden"
      >
        ☰
      </button>

      {/* Right side text */}
      <h1 className="ml-auto text-lg font-semibold">
        Admin Panel
      </h1>

    </header>
  )
}
