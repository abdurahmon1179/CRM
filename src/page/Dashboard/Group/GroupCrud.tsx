import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useState, type SubmitEvent } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Create, getById, Update } from "../../../service"
import { Input, QueryPATH, Select } from "../../../components"
import { CheckCircle2, LayoutGrid, Type } from "lucide-react"


function GroupCrud() {
  const { groupId, stackId: stackPathId } = useParams()
  const navigate = useNavigate()
  const [cookies] = useCookies(['token'])
  const queryClient = useQueryClient()
  const [name, setName] = useState("")
  const [stackId, setStackId] = useState<string | number>(stackPathId ? Number(stackPathId) : "")
  const [teacherId, setTeacherId] = useState<string | number>("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [status, setStatus] = useState<number | string>("");
  const { mutate: CreateGroup, isPending } = Create(
    cookies.token,
    "/groups",
    navigate,
    queryClient,
    QueryPATH.groups
  )
  const { mutate: UpdateGroup } = Update(
    cookies.token,
    `/groups/${groupId}`,
    navigate,
    queryClient,
    QueryPATH.groups,
    [QueryPATH.groups, QueryPATH.groupsMore]
  )

  const statusList = [
    { id: "active", name: "active" },
    { id: "planned", name: "planned" },
    { id: "archived", name: "archived" },
  ]

  function handleSubmit(evt: SubmitEvent<HTMLFormElement>) {
    evt.preventDefault()
    const data = { name, stackId: Number(stackId), teacherId: Number(teacherId), startDate, endDate, status }
    groupId ? UpdateGroup(data) : CreateGroup(data)
  }

  const { data: group = {} } = getById(QueryPATH.groupsMore, cookies.token, `/groups/${groupId}`, groupId)
  useEffect(() => {
    if (group && groupId) {
      setName(group.name)
      setStackId(group.stackId)
      setTeacherId(group.teacherId)
      setStartDate(group.startDate)
      setEndDate(group.endDate)
      setStatus(group.status)
    }
  }, [group])

  return (
    <div className="p-6 lg:p-10 flex justify-center items-start min-h-[calc(100vh-64px)] bg-[#f8fafc]">
      <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

        {/* Oddiy va toza Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">{groupId ? "Update" : "Create"} Group</h2>
            <p className="text-xs text-slate-400 mt-0.5">Enter Group's information</p>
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
              Name Group
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Type size={18} />
              </div>
              <Input
                value={name}
                setValue={setName}
                type="text"
                name="name"
                placeholder="Backend Development"
                extraClass="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Choose Stack
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Type size={18} />
              </div>
              <Select disabled={stackId ? true : false} filteredProps={[]} QueryKey={QueryPATH.stacks} URL="/stacks" defaultOption="Choose stack" setValue={setStackId} value={stackId} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Choose Teacher
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Type size={18} />
              </div>
              <Select params={{ stackId }} filteredProps={[stackId]} QueryKey={QueryPATH.teachers} URL="/teachers" defaultOption="Choose Teacher" setValue={setTeacherId} value={teacherId} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Enter Start date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Type size={18} />
              </div>
              <Input
                value={startDate}
                setValue={setStartDate}
                type="date"
                name="startDate"
                placeholder="enter start date"
                extraClass="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Enter End date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Type size={18} />
              </div>
              <Input
                value={endDate}
                setValue={setEndDate}
                type="date"
                name="endDate"
                placeholder="enter end date"
                extraClass="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Choose Status
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Type size={18} />
              </div>
              <Select
                customList={statusList}
                filteredProps={[]}
                QueryKey={QueryPATH.teachers}
                URL="/teachers"
                defaultOption="Choose Status"
                value={status}
                setValue={setStatus}
              />
            </div>
          </div>

          {/* Saqlash tugmasi */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-slate-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={18} />
              {isPending ? "Loading...." : `${stackId ? "Update" : "Create"}`}
            </button>
          </div>
        </form>


      </div>
    </div>
  );
}

export default GroupCrud
