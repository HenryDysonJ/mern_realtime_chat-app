import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import useApis from '../hooks/useApis';
import { apiEndPoints } from '../apis/endPoints';

const Register = () => {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)
    const [userData, setUserData] = useState({ name: "", password: "" });

    const { request, loading, error } = useApis();

    const handleChange = (key, value) => {
        setUserData((prev) => ({ ...prev, [key]: value }));
    }

    const onLogin = () => navigate('/login')

    const handleCreateUser = async (e) => {
        e.preventDefault();
        try {
            const data = await request("POST", apiEndPoints.auth.REGISTER, userData);
            if (data.status == 200) {
                toast(data.data.message, { type: "success" })
                setTimeout(() => navigate('/login'), 3000)
            }
        } catch (error) {
            console.log(error);
        }

    }

    return (
        <main className="grid min-h-screen place-items-center bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 p-4 text-white sm:p-8">
            <section className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-violet-950/50 lg:grid-cols-2">
                <div className="hidden flex-col justify-between bg-violet-600 p-10 lg:flex">
                    <div className="flex items-center gap-3">
                        <div className="grid size-11 place-items-center rounded-xl bg-white/20 text-xl font-bold">
                            C
                        </div>
                        <span className="text-xl font-semibold">Chat App</span>
                    </div>

                    <div>
                        <h1 className="text-4xl font-bold leading-tight">
                            Start conversations that bring you closer.
                        </h1>
                        <p className="mt-4 max-w-md text-violet-100">
                            Create your account and join a simple, fast, and private chat experience.
                        </p>
                    </div>

                    <p className="text-sm text-violet-200">Your conversations, all in one place.</p>
                </div>

                <div className="flex min-h-[560px] items-center justify-center p-6 sm:p-10">
                    <div className="w-full max-w-md">
                        <div className="mb-8">
                            <div className="mb-6 flex items-center gap-3 lg:hidden">
                                <div className="grid size-10 place-items-center rounded-xl bg-violet-500 font-bold">
                                    C
                                </div>
                                <span className="text-lg font-semibold">Chat App</span>
                            </div>
                            <h2 className="text-3xl font-bold">Create an account</h2>
                            <p className="mt-2 text-slate-400">
                                Fill in your details to get started.
                            </p>
                        </div>

                        <form className="space-y-5">
                            <div>
                                <label htmlFor="register-name" className="mb-2 block text-sm font-medium text-slate-200">
                                    Name
                                </label>
                                <input
                                    id="register-name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
                                    onChange={(e) => handleChange('name', e.target.value)}
                                />
                            </div>

                            <div>
                                <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-slate-200">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="register-password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        placeholder="Create a password"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-20 text-white outline-none placeholder:text-slate-500 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
                                        onChange={(e) => handleChange('password', e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((visible) => !visible)}
                                        className="absolute inset-y-0 right-4 text-sm font-medium text-violet-300 hover:text-violet-200"
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                            </div>

                            {error && <p className='text-red-300'>{error}.</p>}

                            <label className="flex items-start gap-2 text-sm text-slate-300">
                                <input
                                    type="checkbox"
                                    className="mt-0.5 size-4 rounded border-white/10 bg-white/5 accent-violet-500"
                                />
                                <span>I agree to the Terms of Service and Privacy Policy.</span>
                            </label>

                            <button
                                onClick={handleCreateUser}
                                type="submit"
                                className="w-full rounded-xl bg-violet-500 px-5 py-3 font-semibold text-white transition hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                            >
                                {loading ? "Creating account..." : 'Create account'}
                            </button>
                        </form>

                        <p className="mt-8 text-center text-sm text-slate-400">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={onLogin}
                                className="font-semibold text-violet-300 hover:text-violet-200"
                            >
                                Sign in
                            </button>
                        </p>
                    </div>
                </div>
            </section>
            <ToastContainer />
        </main>
    )
}

export default Register