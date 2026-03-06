import { Link } from "react-router";
import { Bars3Icon } from "@heroicons/react/24/outline";

export const NavBar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-white border-b border-gray-100 gap-140">
      
      <div className="flex items-center">
        <span className="text-2xl font-black tracking-tight text-slate-900">
          PostPilot
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
        
        <Link to="/resources" className="flex items-center gap-1 hover:text-black">
          Resources
        </Link>

        <Link to="/success-stories" className="hover:text-black">
          Success stories
        </Link>

        <Link to="/company" className="flex items-center gap-1 hover:text-black">
          Company
        </Link>

        <Link to="/pricing" className="hover:text-black">
          Pricing
        </Link>

        <Link to="/login">
          <button className="px-6 py-2 font-bold text-slate-900 bg-white border-2 border-slate-900 rounded-xl">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="px-6 py-2 font-bold text-white bg-[#f07c48] border-2 border-slate-900 rounded-xl">
            Create free account
          </button>
        </Link>
      </div>
      <button
        className="md:hidden text-2xl">
        <Bars3Icon className="w-6 h-6" />
      </button>
    </nav>
  );
};