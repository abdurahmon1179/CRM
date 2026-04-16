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

const Students: FC<GroupType> = ({ stackPathId }) => {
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
      key: "fullName",
      title: "Full Name",
      render: (_: any, row: any) => `${row.firstName} ${row.lastName}`,
    },
    {
      key: "email",
      title: "Email",
    },
    {
      key: "phone",
      title: "Phone",
    },
    {
      key: "stacks",
      title: "Stacks",
      render: (_: any, row: any) =>
        row.stacks && row.stacks.length > 0
          ? row.stacks.map((s: any) => s.name).join(", ")
          : "-",
    },
    {
      key: "teachers",
      title: "Teachers",
      render: (_: any, row: any) =>
        row.teachers && row.teachers.length > 0
          ? row.teachers.map((t: any) => `${t.firstName} ${t.lastName}`).join(", ")
          : "-",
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
  const { data: students = [] } = GetAll(QueryPATH.students, [name, stackId, teacherId], cookies.token, '/students', { name, stackId, teacherId })


  console.log(students);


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

          {/* Stack tanlash */}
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
              defaultOption="Choose Teacher"
              setValue={setTeacherId}
              value={teacherId}
              QueryKey={QueryPATH.teachers}
              URL="/teachers"
              filteredProps={[]}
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
        <Table columns={columns} data={students} extraClass="mt-5" />
      </div>
    </>

  )
}

export default Students