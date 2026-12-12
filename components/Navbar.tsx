//code used navbar completely in one row so i made it mobile friednly with the three dot icon in phone! old code commented for now!!
// "use client";

// import * as React from "react";
// import EWBLogo from "@/public/EWB Logo.svg";
// import Logo from "@/public/Logo.svg";
// import {
//   NavigationMenu,
//   NavigationMenuContent,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
//   NavigationMenuTrigger,
//   navigationMenuTriggerStyle,
// } from "@/components/ui/navigation-menu";
// import Link from "next/link";
// import Image from "next/image";


// export function Navbar() {
//   return (
//     <NavigationMenu className="min-w-screen border-b border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-700">
//       <NavigationMenuList className="flex min-w-screen px-16 py-4 items-center justify-between">
//         <div>
//           <NavigationMenuItem>
//             <Link href={"/"} className="flex items-center h-full">
//               <Image src={Logo} alt="EWB Logo" height={60} />
//             </Link>
//           </NavigationMenuItem>
//         </div>

//         <div className="flex items-center gap-4">

//           <NavigationMenuItem>
//             <NavigationMenuLink
//               href="/"
//               className={`${navigationMenuTriggerStyle()} font-bold text-md text-[#295393] hover:bg-[#295393] hover:text-white rounded-md px-3 py-2 transition-colors duration-200`}
//             >
//               Home
//             </NavigationMenuLink>
//           </NavigationMenuItem>

//           <NavigationMenuItem>
//             <NavigationMenuLink
//               href="/events"
//               className={`${navigationMenuTriggerStyle()} font-bold text-md text-[#295393] hover:bg-[#295393] hover:text-white rounded-md px-3 py-2 transition-colors duration-200`}
//             >
//               Events
//             </NavigationMenuLink>
//           </NavigationMenuItem>

//           <NavigationMenuItem>
//             <NavigationMenuLink
//               href="/about"
//               className={`${navigationMenuTriggerStyle()} font-bold text-md text-[#295393] hover:bg-[#295393] hover:text-white rounded-md px-3 py-2 transition-colors duration-200`}
//             >
//               About Us
//             </NavigationMenuLink>
//           </NavigationMenuItem>

//           <NavigationMenuItem>
//             <NavigationMenuLink
//               href="/projects"
//               className={`${navigationMenuTriggerStyle()} font-bold text-md text-[#295393] hover:bg-[#295393] hover:text-white rounded-md px-3 py-2 transition-colors duration-200`}
//             >
//               Projects
//             </NavigationMenuLink>
//           </NavigationMenuItem>


//           <NavigationMenuItem>
//             <NavigationMenuLink
//               href="/blog"
//               className={`${navigationMenuTriggerStyle()} font-bold text-md text-[#295393] hover:bg-[#295393] hover:text-white rounded-md px-3 py-2 transition-colors duration-200`}
//             >
//               Blogs
//             </NavigationMenuLink>
//           </NavigationMenuItem>

//           <NavigationMenuItem>
//             <NavigationMenuLink
//               href="/alumni-diaries"
//               className={`${navigationMenuTriggerStyle()} font-bold text-md text-[#295393] hover:bg-[#295393] hover:text-white rounded-md px-3 py-2 transition-colors duration-200`}
//             >
//               Alumni Diaries
//             </NavigationMenuLink>
//           </NavigationMenuItem>

//           <NavigationMenuItem>
//             <NavigationMenuLink
//               href="/contact"
//               className={`${navigationMenuTriggerStyle()} font-bold text-md text-[#295393] hover:bg-[#295393] hover:text-white rounded-md px-3 py-2 transition-colors duration-200`}
//             >

//               Contact Us
//             </NavigationMenuLink>
//           </NavigationMenuItem>
//         </div>

        
        
//       </NavigationMenuList>
//     </NavigationMenu>
//   );
// }


"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Logo from "@/public/Logo.svg";

const links = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blogs" },
  { href: "/alumni-diaries", label: "Alumni Diaries" },
  { href: "/contact", label: "Contact Us" },
];

const linkClass =
  "block font-bold text-[#295393] hover:bg-[#295393] hover:text-white rounded-md px-3 py-2 transition-colors duration-200";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full border-b border-slate-200 bg-white">
      <div className="flex items-center justify-between px-4 py-3 lg:px-16 lg:py-4">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <Image src={Logo} alt="EWB Logo" height={60} className="h-10 w-auto lg:h-[60px]" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-4">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger button (phones/tablets) */}
        <button
          type="button"
          className="lg:hidden rounded-md p-2 text-[#295393] hover:bg-slate-100"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="lg:hidden flex flex-col gap-1 border-t border-slate-200 px-4 py-3">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={linkClass} onClick={() => setOpen(false)}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}