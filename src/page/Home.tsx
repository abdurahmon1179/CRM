import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { PATH } from "../components"

const Home = ({ path }: { path: "login" | "stacks" }) => {
    const navigate = useNavigate()
    useEffect(() => {
        navigate(path == "login" ? PATH.login : PATH.stacks)
    }, [])
    return ""
}

export default Home
