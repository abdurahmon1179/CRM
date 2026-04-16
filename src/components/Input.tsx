import { type ChangeEvent, type Dispatch, type FC, type SetStateAction } from 'react'

interface InputType {
    type: "text" | "password" | "email" | "date",
    placeholder: string,
    extraClass?: string,
    value?: string,
    name:string
    setValue?: Dispatch<SetStateAction<string>>,
    setLoading?: Dispatch<SetStateAction<boolean>>
}

const Input: FC<InputType> = ({ type, placeholder, extraClass, value, setValue, setLoading, name }) => {

    function handleChange(evt: ChangeEvent<HTMLInputElement>) {
        if (setValue) setValue(evt.target.value)
        if (setLoading) setLoading(true)
    }

    return (
        <input
            name={name}
            onChange={handleChange}
            type={type}
            value={value}
            placeholder={placeholder}
            className={`${extraClass} block w-full pl-3  py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-slate-50 focus:bg-white`}
        />
    )
}

export default Input
