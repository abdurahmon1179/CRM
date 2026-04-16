import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useState, type SubmitEvent } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Create, getById, Update } from "../../../service"
import { QueryPATH, Select } from "../../../components"

function TeacherCrud() {
  const { teacherPathId } = useParams()

  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  const queryClient = useQueryClient()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")

  const [stackId, setStackId] = useState<number | "">("")
  const [groupId, setGroupId] = useState<number | "">("")

  const { mutate: createTeacher, isPending } = Create(
    cookies.token,
    "/teachers",
    navigate,
    queryClient,
    QueryPATH.teachers
  )

  const { mutate: updateTeacher } = Update(
    cookies.token,
    `/teachers/${teacherPathId}`,
    navigate,
    queryClient,
    QueryPATH.teachers,
    [QueryPATH.teachers, QueryPATH.teachersMore]
  )

  const { data: teacher = {} } = getById(
    QueryPATH.teachersMore,
    cookies.token,
    `/teachers/${teacherPathId}`,
    teacherPathId
  )

  useEffect(() => {
    if (teacher && teacherPathId) {
      setFirstName(teacher.firstName || "")
      setLastName(teacher.lastName || "")
      setEmail(teacher.email || "")
      setPhone(teacher.phone || "")
      if (teacher.stack) setStackId(teacher.stack.id)
      if (teacher.groups?.length) setGroupId(teacher.groups[0].id)
    }
  }, [teacher, teacherPathId])

  function handleSubmit(evt: SubmitEvent<HTMLFormElement>) {
    evt.preventDefault()

    const data = {
      firstName,
      lastName,
      email,
      phone,
      password,
      stackId: Number(stackId),
      groupId: Number(groupId)
    }

    teacherPathId ? updateTeacher(data) : createTeacher(data)
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-6">
        {teacherPathId ? "Update Teacher" : "Create Teacher"}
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

        {!teacherPathId && (
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        )}

        <Select
          filteredProps={[]}
          QueryKey={QueryPATH.stacks}
          URL="/stacks"
          defaultOption="Choose stack"
          setValue={setStackId}
          value={stackId}
        />

        <Select
          params={{ stackId }}
          filteredProps={[stackId]}
          QueryKey={QueryPATH.groups}
          URL="/groups"
          defaultOption="Choose group"
          setValue={setGroupId}
          value={groupId}
        />

        <button
          disabled={isPending}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          {isPending ? "Loading..." : teacherPathId ? "Update" : "Create"}
        </button>
      </form>
    </div>
  )
}

export default TeacherCrud
