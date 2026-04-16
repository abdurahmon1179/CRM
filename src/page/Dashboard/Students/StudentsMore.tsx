import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate, useParams } from "react-router-dom";
import { getById } from "../../../service";
import { QueryPATH, Modal } from "../../../components";
import { Trash2, Mail, Phone, User, Layers, BookOpen, Edit3 } from "lucide-react";

function StudentsMore() {
    const navigate = useNavigate();
    const [cookies] = useCookies(['token']);
    const { studentId } = useParams();
    const queryClient = useQueryClient();
    const [modal, setModal] = useState(false);

    const { data: student = {} } = getById(QueryPATH.studentsMore, cookies.token, `/students/${studentId}`, studentId);

    const handleDelete = () => {
        console.log("Delete student", student.id);
        setModal(false);
    };

    if (!student || Object.keys(student).length === 0) {
        return <div className="text-center py-20 text-gray-500">Loading student data...</div>;
    }

    return (
        <div className="max-w-5xl mx-auto mt-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Student Details</h2>
                <div className="flex gap-3 mt-4 md:mt-0">
                    <button
                        onClick={() => navigate('update')}
                        className="p-2.5 flex items-center gap-2 bg-gray-100 hover:bg-blue-50 text-gray-500 hover:text-blue-600 rounded-xl transition-all"
                        title="update"
                    >
                        <Edit3 size={20} />
                        Update
                    </button>
                    <button
                        onClick={() => setModal(true)}
                        className="px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 flex items-center gap-2 transition-all"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>
                </div>
            </div>

            {/* Main Card */}
            <div className="bg-white shadow-lg rounded-2xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="flex items-center gap-3">
                        <User size={20} className="text-gray-400" />
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Full Name</p>
                            <p className="text-gray-700 text-lg">{student.firstName} {student.lastName}</p>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-3">
                        <Mail size={20} className="text-gray-400" />
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Email</p>
                            <p className="text-gray-700">{student.email}</p>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-3">
                        <Phone size={20} className="text-gray-400" />
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Phone</p>
                            <p className="text-gray-700">{student.phone}</p>
                        </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-3">
                        <Layers size={20} className="text-gray-400" />
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Status</p>
                            <p className={`font-semibold ${student.deletedAt ? "text-red-600" : "text-green-600"}`}>
                                {student.deletedAt ? "Deleted" : "Active"}
                            </p>
                        </div>
                    </div>

                    {/* Stacks */}
                    <div className="md:col-span-2 flex items-start gap-3">
                        <BookOpen size={20} className="text-gray-400 mt-1" />
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Stacks</p>
                            <p className="text-gray-700">
                                {student.stacks?.length
                                    ? student.stacks.map((s: any) => s.name).join(", ")
                                    : "-"}
                            </p>
                        </div>
                    </div>

                    {/* Teachers */}
                    <div className="md:col-span-2 flex items-start gap-3">
                        <BookOpen size={20} className="text-gray-400 mt-1" />
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Teachers</p>
                            <p className="text-gray-700">
                                {student.teachers?.length
                                    ? student.teachers.map((t: any) => `${t.firstName} ${t.lastName}`).join(", ")
                                    : "-"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Groups Table */}
                {student.groups?.length > 0 && (
                    <div className="mt-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">Groups</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Name</th>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Start Date</th>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Stack ID</th>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Teacher ID</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {student.groups.map((g: any) => (
                                        <tr key={g.id} className="border-t border-gray-200 hover:bg-gray-50">
                                            <td className="px-4 py-2">{g.name}</td>
                                            <td className="px-4 py-2">{g.startDate}</td>
                                            <td className="px-4 py-2">{g.stackId}</td>
                                            <td className="px-4 py-2">{g.teacherId}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* Delete Modal */}
            <Modal
                open={modal}
                title="Delete Student"
                description="Are you sure you want to delete this student?"
                onCancel={() => setModal(false)}
            >
                <div className="flex justify-end gap-3 mt-4">
                    <button
                        onClick={() => setModal(false)}
                        className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleDelete}
                        className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </Modal>
        </div>
    );
}

export default StudentsMore;