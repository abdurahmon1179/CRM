import type { FC, MouseEventHandler, ReactNode } from "react"

interface ButtonType {
    type: "button" | "submit"
    children: ReactNode
    onClick?: MouseEventHandler<HTMLButtonElement>
    extraClass?: string
}

const Button: FC<ButtonType> = ({ type, children, onClick, extraClass }) => {
    return (
        <button
            onClick={onClick}
            type={type}
            className={`${extraClass} w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md shadow-blue-100 transition-all duration-200 transform active:scale-[0.98]`}
        >
            {children}
        </button>
    )
}

export default Button