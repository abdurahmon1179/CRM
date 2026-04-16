import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Layers,
    Users,
    GraduationCap,
    UserSquare,
    DoorOpen,
    LogOut
} from 'lucide-react';

import { Modal, PATH } from "../components";
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

const Sidebar: React.FC = () => {
    const [modal, setModal] = useState(false)
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [,,removeCookies] = useCookies(['token'])


    function handleLogOut(){
        setLoading(true)
        setTimeout(()=>{
            toast.success("Successfully LogOut")
            setModal(false)
        },1000)
        setTimeout(()=>{
            removeCookies("token")
            navigate(PATH.home)
        },1800)
    }

    const menuItems = [
        { id: 2, path: PATH.stacks, title: "Stacks", icon: <Layers size={20} /> },
        { id: 3, path: PATH.groups, title: "Groups", icon: <Users size={20} /> },
        { id: 4, path: PATH.teachers, title: "Teachers", icon: <UserSquare size={20} /> },
        { id: 5, path: PATH.students, title: "Students", icon: <GraduationCap size={20} /> },
        { id: 6, path: PATH.rooms, title: "Rooms", icon: <DoorOpen size={20} /> },
        { id: 7, path: PATH.users, title: "Users", icon: <UserSquare size={20} /> },
    ];

    return (
        <div className="w-[22%] h-screen bg-slate-900 text-white flex flex-col p-4 border-r border-slate-800">
            <div className="flex items-center gap-3 px-4 py-6 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <LayoutDashboard size={20} />
                </div>
                <span className="text-xl font-bold tracking-tight">CRM Admin</span>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.id}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50"
                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            }`
                        }
                    >
                        {item.icon}
                        <span className="font-medium">{item.title}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="pt-4 border-t border-slate-800">
                <button onClick={() => setModal(true)} className="flex cursor-pointer items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 transition-colors w-full">
                    <LogOut size={20} />
                    <span className="font-medium">Chiqish</span>
                </button>
            </div>
            <Modal
                open={modal}
                onCancel={() => setModal(false)}
                title="Tizimdan chiqish"
            >
                <div className="flex flex-col items-center">
                    {/* Ogohlantirish ikonasi animatsiyasi bilan */}
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 ring-8 ring-red-50/50">
                        <LogOut className="w-8 h-8 text-red-500" />
                    </div>

                    {/* Matnlar */}
                    <div className="text-center mb-8">
                        <h4 className="text-lg font-bold text-slate-800 mb-1">
                            Haqiqatan ham chiqmoqchimisiz?
                        </h4>
                        <p className="text-sm text-slate-500 leading-relaxed">
                            Tizimdan chiqqaningizdan so'ng, qayta kirish uchun login va parolingizni kiritishingiz kerak bo'ladi.
                        </p>
                    </div>

                    {/* Tugmalar bo'limi */}
                    <div className="flex items-center gap-3 w-full">
                        <button
                            onClick={() => setModal(false)}
                            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-all active:scale-95"
                        >
                            Bekor qilish
                        </button>

                        <button
                            onClick={handleLogOut}
                            className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-semibold shadow-lg shadow-red-200 hover:bg-red-700 transition-all active:scale-95 flex items-center justify-center gap-2"
                        >
                            {loading ? "Loading..." : <span>Ha, chiqish</span>} 
                        </button>
                    </div>

                    {/* Kichik eslatma */}
                    <p className="mt-6 text-[11px] text-slate-400 font-medium uppercase tracking-widest italic">
                        Xavfsiz seansni yakunlash
                    </p>
                </div>
            </Modal>
        </div>
    );
};

export default Sidebar;