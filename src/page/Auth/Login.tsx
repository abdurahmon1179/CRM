import { Mail, Lock, LayoutDashboard } from 'lucide-react';
import { Button, Input} from '../../components';
import { useQueryClient } from '@tanstack/react-query';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import { LoginFn } from '../../service';

const Login = () => {
  const navigate = useNavigate()
  const [, setCookies,] = useCookies(['token'])
  const queryClient = useQueryClient()

  const { mutate,  isPending } = LoginFn(setCookies, navigate, queryClient)
  

  function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
    evt.preventDefault()

    const target = evt.currentTarget as typeof evt.currentTarget & {
      email: { value: string }
      password: { value: string }
    }

    const data = {
      email: target.email.value,
      password: target.password.value,
    }

    mutate(data)
  }




  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">

        <div className="p-8 pb-0 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-4 shadow-lg shadow-blue-200">
            <LayoutDashboard className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Enter System</h1>
          <p className="text-slate-500 mt-2">Welcome to CRM platform</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 block">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <Input extraClass='pl-10!' name='email' type='email' placeholder='admin@crm.uz' />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700">
                  Password
                </label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <Input extraClass='pl-10!' name='password' type='password' placeholder='••••••••' />
              </div>
            </div>

            <Button type='submit'>{isPending ? "Loading..." : "Enter"}</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;