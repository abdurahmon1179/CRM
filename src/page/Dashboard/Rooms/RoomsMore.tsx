import { useParams, useNavigate } from "react-router-dom"
import { useCookies } from "react-cookie"
import { getById, Delete } from "../../../service"
import { Modal, QueryPATH } from "../../../components"
import { useQueryClient } from "@tanstack/react-query"
import { Pencil, Trash2 } from "lucide-react"
import { useState } from "react"

function RoomsMore() {
    const { roomId } = useParams()
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const [cookies] = useCookies(["token"])
    const [modal, setModal] = useState(false)

    const { data: room = {} } = getById(
        QueryPATH.roomsMore,
        cookies.token,
        `/rooms/${roomId}`,
        roomId
    )

    const { mutate: deleteRoom } = Delete(
        cookies.token,
        `/rooms/${roomId}`,
        queryClient,
        navigate,
        QueryPATH.rooms
    )

    return (
        <div className="max-w-4xl mx-auto p-6">

            <div className="bg-white shadow-lg rounded-2xl p-6">

                {/* HEADER */}
                <div className="flex items-center justify-between border-b pb-6">

                    <div>
                        <h1 className="text-2xl font-bold">{room?.name}</h1>
                        <p className="text-gray-500">
                            Capacity: {room?.capacity || "-"}
                        </p>
                    </div>

                    <div className="flex gap-3">

                        <button
                            onClick={() => navigate("update")}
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

                {/* ROOM INFO */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

                    <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">Room Name</p>
                        <p className="font-semibold">{room?.name || "-"}</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">Capacity</p>
                        <p className="font-semibold">{room?.capacity || "-"}</p>
                    </div>

                </div>

            </div>

            {/* DELETE MODAL */}
            {modal && (
                <Modal
                    open={modal}
                    title="Delete Room"
                    description="Are you sure you want to delete this room?"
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
                            onClick={() => deleteRoom()}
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

export default RoomsMore