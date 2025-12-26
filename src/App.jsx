import { useState } from "react";
import { IoReorderThreeSharp } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col">

      {/* ✅ TOP HEADER */}
      <header className="h-14 bg-slate-900 text-white flex items-center justify-between px-4 shadow-md">
        <button className="text-2xl md:hidden" onClick={() => setOpen(!open)}>
          <IoReorderThreeSharp />
        </button>
        <h1 className="text-lg font-semibold">Dashboard</h1>
      </header>

      <div className="flex flex-1">

        {/* ✅ BACKDROP FOR MOBILE */}
        {open && (
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black bg-opacity-40 z-10 md:hidden"
          ></div>
        )}

        {/* ✅ LEFT SIDEBAR */}
        <aside
          className={`fixed md:static z-20 top-14 md:top-0 left-0 h-full w-64 bg-slate-800 text-white p-4 transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        >
          <div className="flex justify-between ">
            <h2 className="text-xl font-bold mb-6">
              Menu
            </h2>
            <RxCross1 className="font-bold cursor-pointer" onClick={()=>setOpen(false)} />
          </div>


          <ul className="space-y-3">
            <li className="hover:bg-slate-700 p-2 rounded cursor-pointer">
              Dashboard
            </li>
            <li className="hover:bg-slate-700 p-2 rounded cursor-pointer">
              Products
            </li>
            <li className="hover:bg-slate-700 p-2 rounded cursor-pointer">
              Orders
            </li>
            <li className="hover:bg-slate-700 p-2 rounded cursor-pointer">
              Settings
            </li>
          </ul>
        </aside>

      </div>
    </div>
  );
}
