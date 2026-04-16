import { useState, type FC } from "react"
import { Button, Input, QueryPATH, Select, Table } from "../../../components"
import { Plus } from "lucide-react"
import { useCookies } from "react-cookie"
import { GetAll } from "../../../service"
import { debaunce } from "../../../hooks"
import { useNavigate } from "react-router-dom"

interface GroupType {
  stackPathId?: string
}

const Group: FC<GroupType> = ({ stackPathId }) => {
  const navigate = useNavigate()
  const [cookies] = useCookies(['token'])
  const [search, setSearch] = useState<string>("")
  const name = debaunce(search, 1000)
  const [stackId, setStackId] = useState<string | number>(stackPathId ? Number(stackPathId) : "")
  const [teacherId, setTeacherId] = useState<string | number>("")

  const columns = [
    {
      key: "id",
      title: "ID",
    },
    {
      key: "name",
      title: "Name",
    },
    {
      key: "stack",
      title: "Stack",
      render: (value: any) => value?.name || "-",
    },
    {
      key: "teacher",
      title: "Teacher",
      render: (value: any) =>
        value ? `${value.firstName} ${value.lastName}` : "-",
    },
    {
      key: "status",
      title: "Status",
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-xl font-semibold text-xs ${value === "active"
            ? "bg-blue-100 text-blue-700"
            : "bg-red-100 text-red-700"
            }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: "batafsil",
      title: "Batafsil",
      render: (_: any, row: any) => (
        <button
          id={row.id}
          onClick={() => navigate(`${row.id}`)}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-xs transition-all"
        >
          View
        </button>
      ),
    },
  ];

  const params: any = {}

  if (name) params.name = name
  if (stackId) params.stackId = stackId
  if (teacherId) params.teacherId = teacherId

  const { data: groups = [] } = GetAll(
    QueryPATH.groups,
    [name, stackId, teacherId],
    cookies.token,
    "/groups",
    params
  )

  return (
    <>
      <div className="w-full bg-white shadow-lg rounded-[10px] p-4">
        <div className="flex flex-col lg:flex-row items-center gap-4">

          <div className="w-full lg:flex-2">
            <Input
              value={search}
              setValue={setSearch}
              name="search"
              placeholder="Search groups..."
              type="text"
            />
          </div>

          <div className="w-full lg:flex-1">
            <Select
              disabled={stackPathId ? true : false}
              defaultOption="Choose stack"
              setValue={setStackId}
              value={stackId}
              QueryKey={QueryPATH.stacks}
              URL="/stacks"
              filteredProps={[]}
              extraClass={`${stackPathId ? "opacity-[50%] cursor-not-allowed" : ""}`}
            />
          </div>

          <div className="w-full lg:flex-1">
            <Select
              defaultOption="Choose teacher"
              setValue={setTeacherId}
              value={teacherId}
              QueryKey={QueryPATH.teachers}
              URL="/teachers"
              filteredProps={[stackPathId && stackPathId]}
              params={stackPathId ? { stackId: stackPathId } : {}}
            />
          </div>

          <div className="w-full lg:w-auto">
            <Button
              onClick={() => navigate("create")}
              type="button"
              extraClass="w-full lg:px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap">
              <Plus size={18} />
              Create
            </Button>
          </div>
        </div>
        <Table columns={columns} data={groups} extraClass="mt -5" /> 
      </div>
    </>

  )
}    

export default Group