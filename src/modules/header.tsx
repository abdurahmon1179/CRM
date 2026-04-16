import React from 'react';
import { ChevronLeft, Bell } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';
import { useQuery } from '@tanstack/react-query';
import { instance } from '../hooks';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const path = useLocation()
  const [cookies] = useCookies(['token'])
  
  const {data = {}, isLoading} = useQuery({
    queryKey:['me'],
    queryFn:()=> instance(cookies.token).get("/auth/me").then(res => res.data.data)
  })

  

  

  return (
    <header className="sticky top-0 z-10 w-full h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 flex items-center justify-between">
      
      <div className="flex items-center ">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center cursor-pointer gap-2 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-blue-600 transition-all duration-200 group"
        >
          <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span className="font-medium text-sm capitalize">{path.pathname.split("").splice(1).join("")}</span>
        </button>
      </div>

      {/* O'ng tomon: Bildirishnomalar va Profil */}
      <div className="flex items-center gap-4">
        
        {/* Bildirishnoma ikonasi */}
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors group">
          <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Vertikal chiziq */}
        <div className="h-8 w-px bg-slate-200 mx-1"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
              {data.fullName}
            </p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {data.role} 
            </p>
          </div>

          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-100 ring-2 ring-white group-hover:scale-105 transition-all duration-200">
            <span className="text-lg font-bold">
              {data?.fullName?.split(" ")[0]?.split("")[0]}
              {data?.fullName?.split(" ")[1]?.split("")[0]}
            </span>
          </div>
        </div>
      </div>

    </header>
  );
};

export default Header;