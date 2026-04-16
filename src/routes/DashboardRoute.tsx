import { Route, Routes } from "react-router-dom"
import { PATH } from "../components"
import { Group, GroupCrud, GroupMore, Home, NotFound, Rooms, RoomsCrud, RoomsMore, StackCrud, Stacks, StacksMore, StudentCrud, Students, StudentsMore, Teachers, TeachersCrud, TeachersMore, UserCrud, Users, } from "../page"
import { Header, Sitebar } from "../modules"

function DashboardRoute() {

    const routeList = [
        { id: 1, path: PATH.home, element: <Home path="stacks" /> },
        { id: 2, path: PATH.stacks, element: <Stacks /> },
        { id: 3, path: PATH.groups, element: <Group /> },
        { id: 4, path: PATH.teachers, element: <Teachers /> },
        { id: 5, path: PATH.students, element: <Students /> },
        { id: 6, path: PATH.rooms, element: <Rooms /> },
        { id: 7, path: PATH.users, element: <Users /> },
        { id: 8, path: PATH.notFound, element: <NotFound /> },
        { id: 9, path: PATH.stackMore, element: <StacksMore /> },
        { id: 10, path: PATH.stackCrud, element: <StackCrud /> },
        { id: 11, path: PATH.stackUpdate, element: <StackCrud /> },
        { id: 12, path: PATH.groupsMore, element: <GroupMore /> },
        { id: 13, path: PATH.groupsCreate, element: <GroupCrud /> },
        { id: 14, path: PATH.groupsUpdate, element: <GroupCrud /> },
        { id: 15, path: PATH.stackMoreCreateMore, element: <GroupCrud /> },
        { id: 16, path: PATH.stackMoreGroupMore, element: <GroupMore /> },
        { id: 17, path: PATH.stackMoreGroupMoreUpdate, element: <GroupCrud /> },
        { id: 18, path: PATH.studentsMore, element: <StudentsMore /> },
        { id: 19, path: PATH.studentsCreate, element: <StudentCrud /> },
        { id: 20, path: PATH.studentsUpdate, element: <StudentCrud /> },
        { id: 21, path: PATH.teachersMore, element: <TeachersMore/> },
        { id: 22, path: PATH.teachersCreate, element: <TeachersCrud/> },
        { id: 23, path: PATH.teachersUpdate, element: <TeachersCrud/> },
        { id: 24, path: PATH.roomsMore, element: <RoomsMore/> },
        { id: 25, path: PATH.roomCreate, element: <RoomsCrud/> },
        { id: 26, path: PATH.roomUpdate, element: <RoomsCrud/> },
        { id: 27, path: PATH.usersCreate, element: <UserCrud/> },
    ]
    return (
        <div className="flex">
            <Sitebar />
            <div className="w-[78%] h-screen overflow-y-auto">
                <Header />
                <Routes>{routeList.map(item => <Route key={item.id} path={item.path} element={item.element} />)}</Routes>
            </div>
        </div>
    )
}

export default DashboardRoute
