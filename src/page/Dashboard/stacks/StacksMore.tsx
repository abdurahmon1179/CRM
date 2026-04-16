import { Edit3, Trash2, Code2, Layers, Calendar, Info } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCookies } from 'react-cookie';
import { Delete, getById } from '../../../service';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Modal} from '../../../components';
import Group from '../Group/Group';

function StacksMore() {
  const navigate = useNavigate();
  const [cookies] = useCookies(['token']);
  const { stackId } = useParams();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState(false);

  const { data: stack = {} } = getById('stack-more', cookies.token, `/stacks/${stackId}`, stackId);
  const { mutate } = Delete(cookies.token, `/stacks/${stackId}`, queryClient, navigate);

  return (
    <div className="p-6 bg-gray-50 min-h-[calc(100vh-64px)]">

      <div className="w-full max-w-7xl mx-auto">

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-200">

          {/* Header */}
          <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <Layers size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{stack?.name || "Stack Name"}</h1>
                <p className="text-sm text-gray-400 font-medium">Yo'nalish ma'lumotlari</p>
              </div>
            </div>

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

          {/* Delete Modal */}
          <Modal
            open={modal}
            onCancel={() => setModal(false)}
            footer={null}
            title={
              <div className="flex items-center gap-2 text-red-600 font-bold">
                <Trash2 size={20} />
                Stackni o'chirish
              </div>
            }
          >
            <div className="py-4">
              <p className="text-gray-600 text-base leading-relaxed">
                Siz haqiqatdan ham ushbu stackni o'chirib tashlamoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={() => setModal(false)}
                className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold rounded-xl transition-all active:scale-95"
              >
                Bekor qilish
              </button>
              <button
                onClick={() => { mutate(); setModal(false); }}
                className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl shadow-lg shadow-red-200 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Trash2 size={18} />
                O'chirish
              </button>
            </div>
          </Modal>

          {/* Main Content */}
          <div className="p-6 space-y-6">

            {/* Description */}
            <div className="flex gap-4">
              <div className="mt-1">
                <Code2 size={20} className="text-gray-400" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Ishlatiladigan texnologiyalar</span>
                <p className="text-gray-700 font-medium leading-relaxed">
                  {stack?.description || "Stack description will appear here."}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              {/* Yaratilgan sana */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <Calendar size={20} className="text-gray-400" />
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Yaratilgan sana</p>
                  <p className="text-sm font-semibold text-gray-700">01.03.2026</p>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <Info size={20} className="text-gray-400" />
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Status</p>
                  <p className="text-sm font-semibold text-emerald-600">Faol</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Group Table */}
      <div className="mt-6">
        <h2 className='font-bold text-[24px] mb-4'>{stack.name} / group</h2>
        <Group stackPathId={stackId}/>
      </div>

    </div>
  );
}

export default StacksMore;