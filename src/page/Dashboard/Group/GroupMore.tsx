import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate, useParams } from "react-router-dom";
import { Delete, getById } from "../../../service";
import { Modal, QueryPATH } from "../../../components";
import { Edit3, Trash2 } from "lucide-react";

function GroupMore() {

  const navigate = useNavigate();
  const [cookies] = useCookies(['token']);
  const { groupId } = useParams();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState(false);

  const { data: group = {} } = getById(QueryPATH.groupsMore, cookies.token, `/groups/${groupId}`, groupId);
  const { mutate: deleteGroup } = Delete(cookies.token, `/groups/${groupId}`, queryClient, navigate, QueryPATH.groups);

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">

        <div className="max-w-5xl mx-auto space-y-6">

          {/* HEADER */}
          <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">{group?.name}</h1>
              <p className="text-sm text-gray-500">Group ID: {group?.id}</p>
            </div>

            <div className="flex items-center gap-3">

              <span
                className={`px-4 py-1 rounded-xl text-sm font-semibold
                ${group?.status === "active"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-red-100 text-red-700"}`}
              >
                {group?.status}
              </span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate('update')}
                  className="p-2.5 bg-gray-100 hover:bg-blue-50 text-gray-500 hover:text-blue-600 rounded-xl transition-all"
                  title="Tahrirlash"
                >
                  <Edit3 size={20} />
                </button>
                <button
                  onClick={() => setModal(true)}
                  className="p-2.5 bg-gray-100 hover:bg-red-50 text-gray-500 hover:text-red-600 rounded-xl transition-all"
                  title="O'chirish"
                >
                  <Trash2 size={20} />
                </button>
              </div>

            </div>
          </div>


          {/* MAIN INFO */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* STACK */}
            <div className="bg-white rounded-xl shadow p-5">
              <h2 className="font-bold text-lg mb-3">Stack</h2>

              <p className="text-sm">
                <span className="font-semibold">Name:</span>{" "}
                {group?.stack?.name}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                {group?.stack?.description}
              </p>
            </div>


            {/* TEACHER */}
            <div className="bg-white rounded-xl shadow p-5">
              <h2 className="font-bold text-lg mb-3">Teacher</h2>

              <p className="text-sm">
                <span className="font-semibold">Name:</span>{" "}
                {group?.teacher
                  ? `${group.teacher.firstName} ${group.teacher.lastName}`
                  : "-"}
              </p>

              <p className="text-sm text-gray-500">
                {group?.teacher?.email}
              </p>
            </div>


            {/* DATES */}
            <div className="bg-white rounded-xl shadow p-5">
              <h2 className="font-bold text-lg mb-3">Dates</h2>

              <p className="text-sm">
                <span className="font-semibold">Start:</span>{" "}
                {group?.startDate}
              </p>

              <p className="text-sm">
                <span className="font-semibold">End:</span>{" "}
                {group?.endDate}
              </p>
            </div>


            {/* STATISTICS */}
            <div className="bg-white rounded-xl shadow p-5">
              <h2 className="font-bold text-lg mb-3">Statistics</h2>

              <p className="text-sm">
                <span className="font-semibold">Students:</span>{" "}
                {group?.students?.length || 0}
              </p>

              <p className="text-sm">
                <span className="font-semibold">Lessons:</span>{" "}
                {group?.lessons?.length || 0}
              </p>

              <p className="text-sm">
                <span className="font-semibold">Schedules:</span>{" "}
                {group?.schedules?.length || 0}
              </p>
            </div>

          </div>


          {/* SYSTEM INFO */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="font-bold text-lg mb-4">System Info</h2>

            <div className="grid md:grid-cols-3 gap-4 text-sm">

              <div>
                <p className="text-gray-500">Created</p>
                <p className="font-semibold">{group?.createdAt}</p>
              </div>

              <div>
                <p className="text-gray-500">Updated</p>
                <p className="font-semibold">{group?.updatedAt}</p>
              </div>

              <div>
                <p className="text-gray-500">Deleted</p>
                <p className="font-semibold">
                  {group?.deletedAt ? group.deletedAt : "Not deleted"}
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>


      {/* DELETE MODAL */}
      {modal && (
        <Modal
          open={modal}
          title="Delete Group"
          description="Are you sure you want to delete this group?"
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
              onClick={() => deleteGroup()}
              className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

export default GroupMore;