import React, { useEffect, useState, type SubmitEvent } from 'react';
import { Type, AlignLeft, LayoutGrid, CheckCircle2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Create, getById, Update } from '../../../service';
import { useCookies } from 'react-cookie';
import { useQueryClient } from '@tanstack/react-query';
import { QueryPATH } from '../../../components';

const StackCrud: React.FC = () => {
    const { stackId } = useParams()
    const navigate = useNavigate()
    const [cookies] = useCookies(['token'])
    const [name, setName] = useState<string>("")
    const [description, setDescription] = useState<string>("")
    const queryClient = useQueryClient()

    const { mutate: CreateStack } = Create(
        cookies.token,
        "/stacks",
        navigate,
        queryClient,
        QueryPATH.stacks
    )

    const { mutate: UpdateStack } = Update(
        cookies.token,
        `/stacks/${stackId}`,
        navigate,
        queryClient,
        QueryPATH.stacks,
        [QueryPATH.stacks, QueryPATH.stacksMore]
    )

    function handleSubmit(evt: SubmitEvent<HTMLFormElement>) {
        evt.preventDefault()
        const data = { name, description }
        stackId ? UpdateStack(data) : CreateStack(data)
    }


    const { data: stack = {} } = getById('stack-more', cookies.token, `/stacks/${stackId}`, stackId)
    useEffect(() => {
        if (stack && stackId) {
            setName(stack.name)
            setDescription(stack.description)
        }
    }, [stack])
    return (
        <div className="p-6 lg:p-10 flex justify-center items-start min-h-[calc(100vh-64px)] bg-[#f8fafc]">
            <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

                {/* Oddiy va toza Header */}
                <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">{stackId ? "Update" : "Create"} Stack</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Enter stack's information</p>
                    </div>
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                        <LayoutGrid size={20} />
                    </div>
                </div>

                {/* Form tegi qo'shildi */}
                <form onSubmit={handleSubmit} className="p-8 space-y-6">

                    {/* Yo'nalish nomi */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                            Name Stack
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                <Type size={18} />
                            </div>
                            <input
                                value={name}
                                onChange={(evt) => setName(evt.target.value)}
                                type="text"
                                name="name"
                                placeholder="Backend Development"
                                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-slate-800"
                            />
                        </div>
                    </div>

                    {/* Tavsif */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                            Description
                        </label>
                        <div className="relative">
                            <div className="absolute top-3.5 left-0 pl-4 flex items-start pointer-events-none text-slate-400">
                                <AlignLeft size={18} />
                            </div>
                            <textarea
                                value={description}
                                onChange={(evt) => setDescription(evt.target.value)}
                                name="description"
                                rows={4}
                                placeholder="NodeJS, PostgreSQL, Express..."
                                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-slate-800 resize-none"
                            ></textarea>
                        </div>
                    </div>

                    {/* Saqlash tugmasi */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            className="w-full bg-slate-900 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-slate-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            <CheckCircle2 size={18} />
                            {/* {isPending ? "Loading...." : `${stackId ? "Update" : "Create"}`} */}
                            Create
                        </button>
                    </div>
                </form>


            </div>
        </div>
    );
};

export default StackCrud;   