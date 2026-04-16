import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useState, type SubmitEvent } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Create, getById, Update } from "../../../service"
import { QueryPATH, Select } from "../../../components"

function StudentCrud() {
  const { studentId } = useParams()

  const navigate = useNavigate()
  const [cookies] = useCookies(['token'])
  const queryClient = useQueryClient()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")

  const [stackId, setStackId] = useState<number | "">(studentId ? Number(studentId) : "")
  const [groupId, setGroupId] = useState<number | "">("")
  const [teacherId, setTeacherId] = useState<number | "">("")

  const { mutate: createStudent, isPending } = Create(
    cookies.token,
    "/students",
    navigate,
    queryClient,
    QueryPATH.students
  )

  const { mutate: updateStudent } = Update(
    cookies.token,
    `/students/${studentId}`,
    navigate,
    queryClient,
    QueryPATH.students,
    [QueryPATH.students, QueryPATH.studentsMore]
  )

  const { data: student = {} } = getById(
    QueryPATH.studentsMore,
    cookies.token,
    `/students/${studentId}`,
    studentId
  )

  useEffect(() => {
    if (student && studentId) {
      setFirstName(student.firstName || "")
      setLastName(student.lastName || "")
      setEmail(student.email || "")
      setPhone(student.phone || "")

      if (student.stacks?.length) setStackId(student.stacks[0].id)
      if (student.groups?.length) setGroupId(student.groups[0].id)
      if (student.teachers?.length) setTeacherId(student.teachers[0].id)
    }
  }, [student, studentId])

  function handleSubmit(evt: SubmitEvent<HTMLFormElement>) {
    evt.preventDefault()

    const data = {
      firstName,
      lastName,
      email,
      phone,
      password,
      stackId: Number(stackId),
      groupId: Number(groupId),
      teacherId: Number(teacherId)
    }

    studentId ? updateStudent(data) : createStudent(data)
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-6">
        {studentId ? "Update Student" : "Create Student"}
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

        {!studentId && (
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        )}

        <Select filteredProps={[]} QueryKey={QueryPATH.stacks} URL="/stacks" defaultOption="Choose stack" setValue={setStackId} value={stackId} />

        <Select
          params={{ stackId }}
          filteredProps={[stackId]}
          QueryKey={QueryPATH.groups}
          URL="/groups"
          defaultOption="Choose group"
          setValue={setGroupId}
          value={groupId}
        />

        <Select
          params={{ stackId }}
          filteredProps={[stackId]}
          QueryKey={QueryPATH.teachers}
          URL="/teachers"
          defaultOption="Choose teacher"
          setValue={setTeacherId}
          value={teacherId}
        />

        <button
          disabled={isPending}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          {isPending ? "Loading..." : studentId ? "Update" : "Create"}
        </button>
      </form>
    </div>
  )
}

export default StudentCrud