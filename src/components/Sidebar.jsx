"use client";

import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  Trophy,
  Ticket,
  TrendingUp,
  Gift,
  Crown,
  Users,
  MessageSquare,
  Settings,
  Shield,
  ExternalLink,
  FileText,
  Zap,
  Video,
  Spade,
  Star,
  Home,
  User,
  HelpCircle,
  Bell,
  Phone,
  Mail,
  Gamepad2,
  Flame,
  Sparkles,
  ShoppingCart,
  Building,
  Tv,
  Target,
  Activity,
  Award,
} from "lucide-react";
import Tooltip from "./Tooltip";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const [expandedItems, setExpandedItems] = useState({});
  const location = useLocation();
  const navigate = useNavigate();
  const toggleExpanded = (key) => {
    setExpandedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const menuItems = [
    {
      icon: Gamepad2,
      label: "Casino",
      path: "/casino",
      hasSubmenu: true,
      submenu: [
        { label: "Lobby", path: "/casino?tab=lobby", icon: Home },
        {
          label: "Bestplan Originals",
          path: "/casino?tab=originals",
          icon: Star,
        },
        { label: "Hot Games", path: "/casino?tab=hot", icon: Flame },
        { label: "Slots", path: "/casino?tab=slots", icon: Zap },
        { label: "Live Casino", path: "/casino?tab=live", icon: Video },
        { label: "Game Shows", path: "/casino?tab=shows", icon: Tv },
        { label: "Table Games", path: "/casino?tab=table", icon: Spade },
        { label: "New Releases", path: "/casino?tab=new", icon: Sparkles },
        {
          label: "Feature Buy-in",
          path: "/casino?tab=feature",
          icon: ShoppingCart,
        },
        { label: "Providers", path: "/casino?tab=providers", icon: Building },
      ],
    },
    {
      icon: Trophy,
      label: "Sports",
      path: "/sports",
      hasSubmenu: true,
      submenu: [
        { label: "Soccer", path: "/sports?tabs=soccer", icon: Trophy },
        { label: "Tennis", path: "/sports?tabs=tennis", icon: Target },
        { label: "Basketball", path: "/sports?tabs=basketball", icon: Zap },
        { label: "Cricket", path: "/sports?tabs=cricket", icon: Shield },
        {
          label: "American Football",
          path: "/sports?tabs=american-football",
          icon: Trophy,
        },
        {
          label: "Ice Hockey",
          path: "/sports?tabs=ice-hockey",
          icon: Activity,
        },
        { label: "Baseball", path: "/sports?tabs=baseball", icon: Award },
        { label: "Handball", path: "/sports?tabs=handball", icon: Trophy },
        { label: "Racing", path: "/sports?tabs=racing", icon: Activity },
      ],
    },
    {
      icon: Ticket,
      label: "Lottery",
      path: "/lottery",
      hasSubmenu: true,
      submenu: [
        { label: "Lobby", path: "/", icon: Home },
        { label: "Bestplan Originals", path: "/", icon: Star },
        { label: "Hot Games", path: "/casino?tab=hot", icon: Flame },
        { label: "Slots", path: "/casino?tab=slots", icon: Zap },
      ],
    },
    {
      icon: TrendingUp,
      label: "Crypto Trading",
      path: "/trading",
      hasSubmenu: true,
      submenu: [
        { label: "Lobby", path: "/", icon: Home },
        { label: "Bestplan Originals", path: "/", icon: Star },
        { label: "Hot Games", path: "/casino?tab=hot", icon: Flame },
        { label: "Slots", path: "/casino?tab=slots", icon: Zap },
      ],
    },
    {
      icon: Gift,
      label: "Promotions",
      path: "/promotions",
      hasSubmenu: true,
      submenu: [
        { label: "Lobby", path: "/", icon: Home },
        { label: "Bestplan Originals", path: "/", icon: Star },
        { label: "Hot Games", path: "/casino?tab=hot", icon: Flame },
        { label: "Slots", path: "/casino?tab=slots", icon: Zap },
      ],
    },
    {
      icon: Crown,
      label: "VIP Club",
      path: "/vip",
      hasSubmenu: false,
    },
    {
      icon: Gift,
      label: "Bonus",
      path: "/bonus",
      hasSubmenu: false,
      badge: "+300%",
    },
    {
      icon: Users,
      label: "Affiliate",
      path: "/affiliate",
      hasSubmenu: false,
    },
    {
      icon: MessageSquare,
      label: "Forum",
      path: "/forum",
      hasSubmenu: false,
      external: true,
    },
    {
      icon: Settings,
      label: "Provably Fair",
      path: "/provably-fair",
      hasSubmenu: false,
    },
    {
      icon: Shield,
      label: "Responsible Gambling",
      path: "/responsible-gambling",
      hasSubmenu: false,
    },
  ];

  const closeSidebarOnMobile = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  // Determine if sidebar should be collapsed (desktop) or hidden (mobile)
  const isCollapsed = !sidebarOpen && window.innerWidth >= 1024;
  const isHidden = !sidebarOpen && window.innerWidth < 1024;

  // Helper to check if submenu is active based on tab param or page name
  const isSubmenuActive = (subItem) => {
    const url = new URL(
      window.location.origin + location.pathname + location.search
    );

    // For casino tab
    const tab = url.searchParams.get("tab");
    if (subItem.path.includes("/casino?tab=")) {
      const subTab = subItem.path.split("?tab=")[1];
      return tab === subTab && location.pathname.startsWith("/casino");
    }

    // For sports tabs (e.g. /sports?tabs=soccer)
    const tabs = url.searchParams.get("tabs");
    if (subItem.path.includes("/sports?tabs=")) {
      const subTabs = subItem.path.split("?tabs=")[1];
      return tabs === subTabs && location.pathname.startsWith("/sports");
    }

    // Check for page name match (ignoring query)
    const subPath = subItem.path.split("?")[0];
    return location.pathname === subPath;
  };

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`
          md:z-[9] !z-[9999] 
        fixed left-0 top-16 h-[calc(100vh-4rem)] bg-secondary border-r border-gray-800
        transform transition-all duration-300 ease-in-out z-auto
        ${isHidden ? "-translate-x-full" : "translate-x-0"}
        ${isCollapsed ? "w-16" : "w-64"}
        lg:translate-x-0
        `}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <div
          className="h-full overflow-y-auto"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {/* BC Token Section */}
          {!isCollapsed && (
            <div className="px-4 py-2 ">
              <div className="flex items-center justify-between sidebar_main rounded-lg p-3 hover:bg-gray-700 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">B</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white text-sm font-medium">
                        {" "}
                        Token
                      </span>
                      <span className="text-red-400 text-xs">-3.70%</span>
                    </div>
                    <span className="text-gray-400 text-xs">$0.0069149</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </div>
            </div>
          )}

          {/* Collapsed BC Token */}
          {isCollapsed && (
            <div className="p-2 border-b border-gray-800">
              <Tooltip content="BC Token: $0.0069149 (-3.70%)">
                <div className="w-12 h-12 gradient_active rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <div className="w-6 h-6 gradient_active rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">B</span>
                  </div>
                </div>
              </Tooltip>
            </div>
          )}

          {/* Navigation Menu */}
          <nav className={`${isCollapsed ? "px-2" : "px-4"}`}>
            <ul className="space-y-1">
              {menuItems.map((item) => (
                <li key={item.path}>
                  {isCollapsed ? (
                    // Collapsed view - icon only with tooltip
                    <Tooltip content={item.label}>
                      <NavLink
                        to={item.path}
                        onClick={closeSidebarOnMobile}
                        className={({ isActive }) =>
                          `flex items-center justify-center w-12 h-12 rounded-lg transition-colors group ${
                            isActive
                              ? "gradient_active gradient hover:text-white transition-colors group"
                              : "text-gray-300 hover:bg-gray-800 hover:text-white"
                          }`
                        }
                      >
                        <item.icon className="w-5 h-5 text-[#E5E7EB] group-hover:text-highlight" />
                        {item.badge && (
                          <span className="absolute top-0 right-0 bg-yellow-500 text-black text-xs px-1 rounded-full transform translate-x-1 -translate-y-1">
                            {item.badge}
                          </span>
                        )}
                      </NavLink>
                    </Tooltip>
                  ) : item.hasSubmenu ? (
                    <div className="bg-[#1E3A8A] rounded-lg">
                      {/* Parent Item with Accordion */}
                      <button
                        onClick={() => {
                          toggleExpanded(item.path);
                          navigate(item.path);
                        }}
                        className="w-full flex group items-center justify-between px-3 py-3 rounded-lg text-gray-300 bg-[#1E3A8A] gradient hover:text-white transition-colors group"
                      >
                        <div className="flex items-center space-x-3">
                          <item.icon className="w-5 h-5 text-[#E5E7EB] group-hover:text-highlight" />
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-5 rounded h-5 text-gray bg-[#1E3A8A] transition-transform duration-200 ${
                            expandedItems[item.path] ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Submenu */}
                      <div
                        className={`
                        overflow-hidden transition-all duration-300 ease-in-out
                        ${
                          expandedItems[item.path]
                            ? "max-h-[20rem] opacity-100"
                            : "max-h-0 opacity-0"
                        }
                      `}
                      >
                        <ul className=" mt-1 space-y-1">
                          {item.submenu.map((subItem) => (
                            <li key={subItem.path}>
                              <NavLink
                                to={subItem.path}
                                onClick={closeSidebarOnMobile}
                                className={`block px-3 py-2 rounded-lg group transition-colors text-sm ${
                                  isSubmenuActive(subItem)
                                    ? "gradient_active gradient hover:text-white transition-colors group"
                                    : "text-gray-400 gradient hover:text-white"
                                }`}
                              >
                                <div className="flex items-center space-x-3">
                                  <subItem.icon className="w-5 h-5 text-[#E5E7EB] group-hover:text-highlight" />
                                  <span className="text-sm font-medium">
                                    {subItem.label}
                                  </span>
                                </div>
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    /* Regular Menu Item */
                    <NavLink
                      to={item.path}
                      onClick={closeSidebarOnMobile}
                      className={({ isActive }) =>
                        `flex items-center justify-between group px-3 py-3 rounded-lg transition-colors group ${
                          isActive
                            ? "bg-green-500 text-white"
                            : "text-gray-300 gradient hover:text-white"
                        }`
                      }
                    >
                      <div className="flex items-center space-x-3">
                        <item.icon className="w-5 h-5 text-[#E5E7EB] group-hover:text-highlight" />
                        <span className="text-sm font-medium">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {item.badge && (
                          <span className="bg-yellow-500 text-black text-xs px-2 py-0.5 rounded font-bold">
                            {item.badge}
                          </span>
                        )}
                        {item.external && (
                          <ExternalLink className="w-3 h-3 text-gray-500" />
                        )}
                      </div>
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Custom CSS to hide scrollbar */}
        <style jsx>{`
          aside::-webkit-scrollbar {
            display: none;
          }
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </aside>
    </>
  );
};

export default Sidebar;
