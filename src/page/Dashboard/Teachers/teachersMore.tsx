import { useParams, useNavigate } from "react-router-dom"
import { useCookies } from "react-cookie"
import { getById, Delete } from "../../../service"
import { Modal, QueryPATH } from "../../../components"
import { useQueryClient } from "@tanstack/react-query"
import { Pencil, Trash2 } from "lucide-react"
import { useState } from "react"

function TeachersMore() {
  const { teacherPathId } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [cookies] = useCookies(["token"])
  const [modal, setModal] = useState(false);

  const { data: teacher = {} } = getById(
    QueryPATH.teachersMore,
    cookies.token,
    `/teachers/${teacherPathId}`,
    teacherPathId
  )

  const { mutate: deleteTeacher } = Delete(
    cookies.token,
    `/teachers/${teacherPathId}`,
    queryClient,
    navigate,
    QueryPATH.teachers
  )

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6">
        <div className="flex items-center justify-between border-b pb-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold">
              {teacher?.firstName?.[0]}
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                {teacher.firstName} {teacher.lastName}
              </h1>
              <p className="text-gray-500">
                {teacher.stack?.name || "No stack"}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate(`update`)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold"
            >
              <Pencil size={16} />
              Update
            </button>
            <button
              onClick={() => setModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-semibold">{teacher.email || "-"}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Phone</p>
            <p className="font-semibold">{teacher.phone || "-"}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Stack</p>
            <p className="font-semibold">{teacher.stack?.name || "-"}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Groups</p>
            <p className="font-semibold">
              {teacher.groups?.length || 0}
            </p>
          </div>

        </div>
      </div>

      {modal && (
        <Modal
          open={modal}
          title="Delete Group"
          description="Are you sure you want to delete this group?"
          onCancel={() => setModal(false)}
        >
          <div className="flex justify-end gap-3 mt-4">
            <button
              onClick={() => setModal(false)}
              className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                deleteTeacher()
              }}
              className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default TeachersMore