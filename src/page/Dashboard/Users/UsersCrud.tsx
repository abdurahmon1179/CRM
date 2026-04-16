import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useState, type SubmitEvent } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Create, getById, Update } from "../../../service"
import { QueryPATH } from "../../../components"

function UserCrud() {

  const { userId } = useParams()
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  const queryClient = useQueryClient()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")

  const { mutate: createUser, isPending } = Create(
    cookies.token,
    "/users",
    navigate,
    queryClient,
    QueryPATH.users
  )

  const { mutate: updateUser } = Update(
    cookies.token,
    `/users/${userId}`,
    navigate,
    queryClient,
    QueryPATH.users,
    [QueryPATH.users, QueryPATH.usersMore]
  )

  const { data: user = {} } = getById(
    QueryPATH.usersMore,
    cookies.token,
    `/users/${userId}`,
    userId
  )

  useEffect(() => {

    if (!userId) return

    setFirstName(user?.firstName || "")
    setLastName(user?.lastName || "")
    setEmail(user?.email || "")
    setPhone(user?.phone || "")

  }, [user])

  function handleSubmit(evt: SubmitEvent<HTMLFormElement>) {
    evt.preventDefault()

    const data = userId
      ? { firstName, lastName, email, phone }
      : { firstName, lastName, email, phone, password }

    userId ? updateUser(data) : createUser(data)
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6">

      <h2 className="text-2xl font-semibold mb-6">
        {userId ? "Update User" : "Create User"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
        />

        {!userId && (
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        )}

        <button
          disabled={isPending}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          {isPending ? "Loading..." : userId ? "Update" : "Create"}
        </button>

      </form>

    </div>
  )
}

export default UserCrud