"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const links = [
  { label: "Home", to: "/" },
  { label: "Tracks", to: "/tracks" },
];

const NavDrawer: React.FC = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => setOpen((prev) => !prev);
  const closeDrawer = () => setOpen(false);

  return (
    <div>
      {/* Burger Button */}
      <button
        onClick={toggleDrawer}
        className="p-2 rounded-md hover:bg-gray-900 transition duration-300 cursor-pointer focus:outline-none"
        aria-label="Toggle navigation"
      >
        <Menu size={24} />
      </button>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Background overlay */}
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
            />

            {/* Sliding panel */}
            <motion.aside
              className="fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 flex flex-col p-6"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-black">Menu</h2>
                <button
                  onClick={closeDrawer}
                  aria-label="Close menu"
                  className="cursor-pointer text-black hover:bg-gray-100 p-1 transition duration-300 rounded-full"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="space-y-4">
                {links.map((link) => (
                  <Link
                    key={link.to}
                    href={link.to}
                    onClick={closeDrawer}
                    className="block text-gray-900 hover:text-gray-700 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavDrawer;
