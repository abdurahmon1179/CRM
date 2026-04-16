interface Column {
    key: string;
    title: string;
    render?: (value: any, row: any) => React.ReactNode;
}

interface TableProps {
    columns: Column[];
    data: any[];
    extraClass?: string;
}

const Table: React.FC<TableProps> = ({ columns, data, extraClass }) => {
    return (
        <div className={`overflow-x-auto bg-white shadow rounded-xl p-4 ${extraClass}`}>
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                className="px-4 py-2 text-left text-sm font-semibold text-gray-700"
                            >
                                {col.title}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                    {data.length > 0 ? (
                        data.map((row, idx) => (
                            <tr
                                key={idx}
                                className="hover:bg-gray-50 transition-colors duration-200"
                            >
                                {columns.map((col) => {
                                    const value = row[col.key];

                                    return (
                                        <td
                                            key={col.key}
                                            className="px-4 py-2 text-sm text-gray-600 whitespace-nowrap"
                                        >
                                            {col.render
                                                ? col.render(value, row)
                                                : value}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="px-4 py-6 text-center text-gray-400"
                            >
                                No data
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table