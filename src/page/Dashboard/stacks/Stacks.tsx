import React, { useState, type ChangeEvent } from 'react';
import { Search, Plus, MoreVertical, Code2 } from 'lucide-react';
import { useCookies } from 'react-cookie';
import { useQuery } from '@tanstack/react-query';
import { debaunce, instance } from '../../../hooks';
import { useNavigate } from 'react-router-dom';
import { PATH } from '../../../components';

const Stacks: React.FC = () => {
  
  const [search, setSearch] = useState("")
  const name = debaunce(search, 1000)
  const [cookies] = useCookies(['token'])
  const navigate = useNavigate()
  const { data: stacks = []} = useQuery({
    queryKey: ['stacks', name],
    queryFn: () => instance(cookies.token).get("/stacks",{
      params:{name}
    }).then(res => res.data.data)
  })

  function handleSearch(evt:ChangeEvent<HTMLInputElement>){
    setSearch(evt.target.value)
  }

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-[calc(100vh-64px)]">

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            name='search'
            onChange={handleSearch}
            type="text"
            placeholder="Search stack..."
            className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white shadow-sm text-sm"
          />
        </div>

        <button onClick={()=> navigate(PATH.stackCrud)} className="cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-200 transition-all active:scale-95">
          <Plus size={20} />
          <span>Create Stack</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {stacks.map((item: any) => (
          <div
            key={item.id}
            className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 relative overflow-hidden"
          >

            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl ${item.color} shadow-sm transition-transform group-hover:scale-110 duration-300`}>
                <Code2 size={28} />
              </div>

              <button onClick={()=> navigate(`${item.id}`)} className="cursor-pointer text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                <MoreVertical size={20} />
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors tracking-tight">
                {item.name}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>

            <div className="mt-2 pt-4 border-t border-slate-50">
              <div className="w-10 h-1 bg-slate-100 rounded-full group-hover:w-full group-hover:bg-blue-400 transition-all duration-500"></div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Stacks;