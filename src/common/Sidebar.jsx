import { useState } from "react";
import { Link } from "react-router";

export default function Sidebar({ open, closeSidebar }) {
  const [openProduct, setOpenProduct] = useState(false);
  
  return (
    <>
      {open && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 z-10 md:hidden"
        ></div>
      )}

      <aside
        className={`fixed md:static z-20 top-14 md:top-0 left-0 
        h-full w-64 bg-slate-800 text-white p-6 
        transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <h2 className="text-2xl font-bold mb-8 text-center tracking-wide font-serif">
          Admin Panel
        </h2>

        {/* reduced gap here */}
        <ul className="space-y-2 font-serif">


          <li>
            <Link
              to="/user-account"
              onClick={closeSidebar}
              className="block px-4 py-2 rounded-lg text-lg font-medium
              hover:bg-slate-700 transition-all duration-200"
            >
              User Account
            </Link>
          </li>

          <li>
            <Link
              to="/home"
              onClick={closeSidebar}
              className="block px-4 py-2 rounded-lg text-lg font-medium
              hover:bg-slate-700 transition-all duration-200"
            >
              Helper Account
            </Link>
          </li>
          <li>
            {/* Products main button */}
            <div
              onClick={() => setOpenProduct(!openProduct)}
              className="block px-4 py-2 rounded-lg text-lg font-medium
    hover:bg-slate-700 transition-all duration-200 cursor-pointer"
            >
              Products
            </div>

            {/* Sub menu */}
            {openProduct && (
              <div className="ml-6 mt-2 space-y-2">
                <Link
                  to="/add-products"
                  onClick={closeSidebar}
                  className="block px-4 py-2 rounded-md text-sm hover:bg-slate-700"
                >
                  Add Product
                </Link>

                <Link
                  to="/view-products"
                  onClick={closeSidebar}
                  className="block px-4 py-2 rounded-md text-sm hover:bg-slate-700"
                >
                  View Products
                </Link>
              </div>
            )}
          </li>


          <li>
            <Link
              to="/comlete-work"
              onClick={closeSidebar}
              className="block px-4 py-2 rounded-lg text-lg font-medium
              hover:bg-slate-700 transition-all duration-200"
            >
              Request
            </Link>
          </li>

        </ul>
      </aside>
    </>
  );
}
