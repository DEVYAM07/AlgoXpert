// components/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  CalendarCheck,
  Compass,
  BarChart3,
} from "lucide-react";

const links = [
  { name: "CP Assistant", href: "/", icon: Home },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Study Routine", href: "/study-routine", icon: CalendarCheck },
  { name: "custom problemset", href: "/recommendations", icon: Compass },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-screen w-64 border-r border-gray-200 bg-white flex flex-col px-5 py-6">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-cyan-600">CP Assistant</h1>
        <p className="text-sm text-gray-500">
          Your competitive programming companion
        </p>
      </div>

      {/* Navigation */}
      <nav>
        <ul className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon; // Store the icon component in a variable then use it direcly 
            const isActive = pathname === link.href;

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-cyan-500 text-white"
                      : "text-gray-700 hover:bg-teal-600 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      isActive ? "text-white" : "text-gray-400"
                    }`}
                  />
                  <span className="text-sm font-medium">{link.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}


