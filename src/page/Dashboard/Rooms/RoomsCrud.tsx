import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useState, type SubmitEvent } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Create, getById, Update } from "../../../service"
import { QueryPATH } from "../../../components"

function RoomsCrud() {

    const { roomId } = useParams()
    const navigate = useNavigate()
    const [cookies] = useCookies(["token"])
    const queryClient = useQueryClient()

    const [name, setName] = useState("")
    const [capacity, setCapacity] = useState<number | "">("")

    const { mutate: createRoom, isPending } = Create(
        cookies.token,
        "/rooms",
        navigate,
        queryClient,
        QueryPATH.rooms
    )

    const { mutate: updateRoom } = Update(
        cookies.token,
        `/rooms/${roomId}`,
        navigate,
        queryClient,
        QueryPATH.rooms,
        [QueryPATH.rooms, QueryPATH.roomsMore]
    )

    const { data: room = {} } = getById(
        QueryPATH.roomsMore,
        cookies.token,
        `/rooms/${roomId}`,
        roomId
    )

    useEffect(() => {

        if (!roomId) return

        setName(room?.name || "")
        setCapacity(room?.capacity || "")

    }, [room])

    function handleSubmit(evt: SubmitEvent<HTMLFormElement>) {
        evt.preventDefault()

        const data = {
            name,
            capacity: Number(capacity)
        }

        roomId ? updateRoom(data) : createRoom(data)
    }

    return (
        <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6">

            <h2 className="text-2xl font-semibold mb-6">
                {roomId ? "Update Room" : "Create Room"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="text"
                    placeholder="Room Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2"
                />

                <input
                    type="number"
                    placeholder="Capacity"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full border rounded-lg px-3 py-2"
                />

                <button
                    disabled={isPending}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                    {isPending ? "Loading..." : roomId ? "Update" : "Create"}
                </button>

            </form>

        </div>
    )
}

export default RoomsCrud