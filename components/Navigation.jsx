"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Stats", href: "#stats" },
    { label: "Clients", href: "#clients" },
    { label: "Accredian Edge", href: "#accredianEdge" },
    { label: "CAT", href: "#cat" },
    { label: "How It Works", href: "#howItWorks" },
    { label: "FAQs", href: "#faqs" },
    { label: "Testimonials", href: "#testimonials" },
  ];

  useEffect(() => {
    const sectionEntries = navItems
      .map((item) => {
        const id = item.href.replace("#", "");
        const element = document.getElementById(id);
        return element ? { id, label: item.label, element } : null;
      })
      .filter(Boolean);

    if (!sectionEntries.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const current = sectionEntries.find((item) => item.element === visible[0].target);
          if (current) {
            setActiveItem(current.label);
          }
        }
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5],
        rootMargin: "-35% 0px -45% 0px",
      }
    );

    sectionEntries.forEach((item) => observer.observe(item.element));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white shadow-md py-6 px-6 md:px-14">
      <div className="max-w-340 mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <Link href="#home" className="flex items-center">
            <img
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
              alt="logo"
              className="w-31 h-8"
            />
          </Link>
        </div>

        <ul className="hidden md:flex justify-end items-center flex-1 space-x-8">
          {navItems.map((item) => {
            const isActive = item.label === activeItem;
            return (
              <li
                key={item.label}
                className={`text-[16px] font-normal cursor-pointer ${
                  isActive ? "text-universal font-semibold border-b-[3px] border-universal" : "text-black"
                }`}
              >
                <Link
                  href={item.href}
                  onClick={() => {
                    setActiveItem(item.label);
                    setIsOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center"
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-8 h-8 text-black cursor-pointer"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>

          {isOpen && (
            <div className="absolute top-22 right-5 bg-white shadow-lg p-6 rounded-xl">
              <ul className="flex flex-col space-y-4">
                {navItems.map((item) => {
                  const isActive = item.label === activeItem;
                  return (
                    <li key={item.label} className="text-[16px] text-black cursor-pointer">
                      <Link
                        href={item.href}
                        onClick={() => {
                          setActiveItem(item.label);
                          setIsOpen(false);
                        }}
                        className={
                          isActive
                            ? "text-universal font-semibold border-b-2 border-universal"
                            : "text-black"
                        }
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
