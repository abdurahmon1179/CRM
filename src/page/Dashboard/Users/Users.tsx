import { useState } from "react"
import { Button, Input, QueryPATH, Table } from "../../../components"
import { Plus } from "lucide-react"
import { useCookies } from "react-cookie"
import { GetAll } from "../../../service"
import { debaunce } from "../../../hooks"
import { useNavigate } from "react-router-dom"

function Users() {

    const navigate = useNavigate()
    const [cookies] = useCookies(["token"])

    const [search, setSearch] = useState("")
    const name = debaunce(search, 700)

    const columns = [
        {
            key: "id",
            title: "ID",
        },
        {
            key: "firstName",
            title: "Name",
            render: (_: any, row: any) =>
                `${row?.firstName || ""} ${row?.lastName || ""}`,
        },
        {
            key: "email",
            title: "Email",
            render: (_: any, row: any) => row?.email || "-",
        },
        {
            key: "phone",
            title: "Phone",
            render: (_: any, row: any) => row?.phone || "-",
        },
        {
            key: "details",
            title: "Details",
            render: (_: any, row: any) => (
                <button
                    onClick={() => navigate(`${row.id}`)}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-xs transition-all"
                >
                    View
                </button>
            ),
        },
    ]

    const params: any = {}
    if (name) params.name = name

    const { data: users = [] } = GetAll(
        QueryPATH.users,
        [name],
        cookies.token,
        "/users",
        params
    )

    return (
        <div className="w-full bg-white shadow-lg rounded-[10px] p-4">

            <div className="flex flex-col lg:flex-row items-center gap-4">

                <div className="w-full lg:flex-1">
                    <Input
                        value={search}
                        setValue={setSearch}
                        name="search"
                        placeholder="Search users..."
                        type="text"
                    />
                </div>

                <div className="w-full lg:w-auto">
                    <Button
                        onClick={() => navigate("create")}
                        type="button"
                        extraClass="w-full lg:px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                        <Plus size={18} />
                        Create User
                    </Button>
                </div>

            </div>

            <Table columns={columns} data={users} extraClass="mt-5" />

        </div>
    )
}

export default Users