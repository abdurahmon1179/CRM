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

const Teachers: FC<GroupType> = ({ stackPathId }) => {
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
      key: "firstName",
      title: "Teacher",
      render: (_: any, row: any) =>
        `${row.firstName} ${row.lastName}`,
    },
    {
      key: "email",
      title: "Email",
      render: (value: any, row:any) => row?.email || "-",

    },
    {
      key: "stack",
      title: "Stack",
      render: (value: any) => value?.name || "-",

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

  const { data: teachers = [] } = GetAll(
    QueryPATH.teachers,
    [name, stackId, teacherId],
    cookies.token,
    "/teachers",
    params
  )

  console.log("TEACHERS:", teachers)


  return (
    <>
      <div className="w-full bg-white shadow-lg rounded-[10px] p-4">
        <div className="flex flex-col lg:flex-row items-center gap-4">

          <div className="w-full lg:flex-2">
            <Input
              value={search}
              setValue={setSearch}
              name="search"
              placeholder="Search teachers..."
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

          {/* O'qituvchi tanlash */}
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

          {/* Create tugmasi */}
          <div className="w-full lg:w-auto">
            <Button
              onClick={() => navigate("create")}
              type="button"
              extraClass="w-full lg:px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Plus size={18} />
              Create
            </Button>
          </div>
        </div>
        <Table columns={columns} data={teachers} extraClass="mt-5" />
      </div>
    </>

  )
}

export default Teachers