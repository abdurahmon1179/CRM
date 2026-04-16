import type { Dispatch, FC, SetStateAction } from "react"
import { useCookies } from "react-cookie"
import { GetAll } from "../service"

interface SelectType {
    extraClass?: string,
    QueryKey: string,
    URL: '/stacks' | '/teachers' | '/students' | '/rooms' | '/users' | '/groups',
    filteredProps: any[],
    params?: any,
    value: number | string,
    setValue: Dispatch<SetStateAction<number | string>>,
    defaultOption: string,
    disabled?: boolean,
    customList?: any[]
}

const Select: FC<SelectType> = ({ extraClass, QueryKey, URL, filteredProps, params, value, setValue, defaultOption, disabled, customList }) => {
    const [cookies] = useCookies(['token'])
    const { data = [] } = customList ? { data: customList } : GetAll(QueryKey, filteredProps, cookies.token, URL, params)


    return (
        <div>
            <select disabled={disabled} value={value} onChange={(e) => setValue(e.target.value == "0" ? "" : e.target.value)} className={`${extraClass} ${disabled ? "opacity-50 cursor-not-allowed" : ""} block w-full pl-10  py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-slate-50 focus:bg-white`}>
                <option value={0}>{defaultOption}</option>
                {data.map((item: any) =>
                    <option key={item.id} value={item.id}>
                        {item.name || `${item.firstName} ${item.lastName} - (${item.stack?.name || "-"})`}
                    </option>
                )}
            </select>
        </div>
    )
}

export default Select
