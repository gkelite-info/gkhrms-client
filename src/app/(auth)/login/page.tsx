'use client'
import { Suspense, useState } from 'react'
import axios from 'axios'
import { useRouter, useSearchParams } from 'next/navigation'
import { useDispatch } from 'react-redux'
import {
  LayoutGrid,
  Users,
  BarChart2,
  Layers,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  Check,
  CheckCircle2,
} from 'lucide-react'
import { origin } from '@/api-requests/config'
import { setRoleFromStorage, setTokenFromStorage } from '../../../../Features/Auth/Slice/loginSlice'
import { Roles } from '../../../../Features/Auth/Slice/loginType'

const FEATURE_ITEMS = [
  {
    icon: Users,
    title: 'Manage Your Work',
    description: 'Stay on top of tasks, teams, and day-to-day activities.',
  },
  {
    icon: BarChart2,
    title: 'Track Performance',
    description: 'Monitor progress, productivity, and performance insights.',
  },
  {
    icon: Layers,
    title: 'Stay Connected',
    description: 'Access the tools and information you need in one place.',
  },
]

function resolveRole(apiRole: string): { roleForRedux: Roles | null; redirectPath: string } {
  const normalized = apiRole.toLowerCase()

  if (normalized === 'admin') return { roleForRedux: 'Admin', redirectPath: '/admin' }
  if (normalized === 'employee') return { roleForRedux: 'Employee', redirectPath: '/employee' }
  if (normalized === 'hr') return { roleForRedux: 'Hr', redirectPath: '/hr' }
  if (normalized === 'manager') return { roleForRedux: 'Manager', redirectPath: '/manager' }
  if (normalized === 'teamlead' || normalized === 'team lead') {
    return { roleForRedux: 'TeamLead', redirectPath: '/teamlead' }
  }
  if (normalized === 'productmanager' || normalized === 'product manager' || normalized === 'pm') {
    return { roleForRedux: 'ProductManager', redirectPath: '/productmanager' }
  }
  if (normalized === 'hrmanager' || normalized === 'hr manager' || normalized === 'hrm') {
    return { roleForRedux: 'HrManager', redirectPath: '/hrmanager/attendance' }
  }
  if (normalized === 'finance' || normalized === 'financemanager' || normalized === 'finance manager') {
    return { roleForRedux: 'FinanceManager', redirectPath: '/financemanager/attendance' }
  }
  if (normalized === 'financeexecutive' || normalized === 'finance executive' || normalized === 'fe') {
    return { roleForRedux: 'FinanceExecutive', redirectPath: '/financeexecutive/attendance' }
  }
  if (normalized === 'accountant' || normalized === 'account' || normalized === 'accounts') {
    return { roleForRedux: 'Accountant', redirectPath: '/accountantmanager' }
  }
  if (normalized === 'accountantmanager' || normalized === 'accountant manager' || normalized === 'am') {
    return { roleForRedux: 'AccountantManager', redirectPath: '/accountantmanager/attendance' }
  }
  if (normalized === 'accountantexecutive' || normalized === 'accountant executive' || normalized === 'ae') {
    return { roleForRedux: 'AccountantExecutive', redirectPath: '/accountantexecutive/attendance' }
  }
  if (normalized === 'techadmin' || normalized === 'tech admin' || normalized === 'ta') {
    return { roleForRedux: 'TechAdmin', redirectPath: '/techadmin/attendance' }
  }
  if (normalized === 'superadmin' || normalized === 'super admin' || normalized === 'sa') {
    return { roleForRedux: 'SuperAdmin', redirectPath: '/superadmin/attendance' }
  }
  if (normalized === 'chairman' || normalized === 'chairperson' || normalized === 'chairmen') {
    return { roleForRedux: 'Chairman', redirectPath: '/chairman/company-setup' }
  }
  if (
    normalized === 'assistantmanager' ||
    normalized === 'assistant manager' ||
    normalized === 'asstmanager' ||
    normalized === 'asst manager'
  ) {
    return { roleForRedux: 'AssistantManager', redirectPath: '/asstmanager/attendance' }
  }

  return { roleForRedux: null, redirectPath: '/unauthorized' }
}

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const dispatch = useDispatch()
  const step = searchParams.get('step')
  const isForgotPasswordStep = step === 'forgot-password' || step === 'change-password'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loading, setLoading] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const passwordRules = [
    { label: 'At least 8 characters', valid: newPassword.length >= 8 },
    { label: 'One uppercase', valid: /[A-Z]/.test(newPassword) },
    { label: 'One number', valid: /\d/.test(newPassword) },
    {
      label: 'One special character',
      valid: /[!@#$%^&*(),.?":{}|<>_\-\\/\[\];'`~+=]/.test(newPassword),
    },
  ]

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if ((newPassword || confirmNewPassword) && newPassword !== confirmNewPassword) {
      return alert('New passwords do not match')
    }
    if (email.trim() && newPassword) {
      setPassword(newPassword)
    }
    router.push('/login')
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return alert('Enter your email or username')
    if (!password) return alert('Enter your password')

    try {
      setLoading(true)
      const res = await axios.post(`${origin}/api/v1/employee/login`, {
        email: email.trim(),
        password,
      })
      const employee = res.data.employee
      const token = res.data.token

      localStorage.setItem('employeeId', employee.employeeId.toString())
      if (token) {
        localStorage.setItem('token', token)
      }

      const { roleForRedux, redirectPath } = resolveRole(employee.role || '')
      if (roleForRedux) {
        dispatch(setRoleFromStorage(roleForRedux))
        if (token) {
          dispatch(setTokenFromStorage(token))
        }
      }

      router.push(redirectPath)
    } catch (err: unknown) {
      const message = axios.isAxiosError<{ message?: string }>(err)
        ? err.response?.data?.message
        : undefined
      alert(message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  if (isForgotPasswordStep) {
    return (
      <div
        className="relative min-h-screen lg:h-screen w-full overflow-x-hidden lg:overflow-hidden bg-[#ECE6FA] bg-cover bg-center bg-no-repeat flex items-center justify-center px-6 py-4 lg:px-14 lg:py-4"
        style={{ backgroundImage: "url('/images/change_password.png')" }}
      >
        <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-center lg:justify-end lg:pr-10">
          <div className="w-full max-w-[420px] bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(68,26,138,0.18)] p-5 sm:p-7">
            <div className="flex justify-center">
              <svg
                width="64"
                height="64"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M32 6L52 13.5V29C52 42.2 43.4 53.6 32 58C20.6 53.6 12 42.2 12 29V13.5L32 6Z"
                  fill="#EFE8FF"
                />
                <rect x="24" y="23" width="16" height="13" rx="3" fill="#6314CE" />
                <path
                  d="M27.5 23V19.5C27.5 17.0147 29.5147 15 32 15C34.4853 15 36.5 17.0147 36.5 19.5V23"
                  stroke="#6314CE"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="32" cy="28.5" r="1.6" fill="#FFFFFF" />
                <path d="M32 29.5V32.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                <rect
                  x="19"
                  y="36"
                  width="24"
                  height="9"
                  rx="4.5"
                  fill="#FFFFFF"
                  stroke="#D8C9FA"
                  strokeWidth="1.2"
                />
                <circle cx="24" cy="40.5" r="1.4" fill="#6314CE" />
                <circle cx="28" cy="40.5" r="1.4" fill="#6314CE" />
                <circle cx="32" cy="40.5" r="1.4" fill="#6314CE" />
                <circle cx="36" cy="40.5" r="1.4" fill="#6314CE" />
                <circle cx="40" cy="40.5" r="1.4" fill="#6314CE" />
                <circle cx="47" cy="41.5" r="6" fill="#5410B2" />
                <path
                  d="M44.5 41.5C44.5 40.1 45.6 39 47 39C47.9 39 48.7 39.5 49.1 40.2M49.5 41.5C49.5 42.9 48.4 44 47 44C46.1 44 45.3 43.5 44.9 42.8"
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h2 className="mt-2.5 text-xl font-bold text-[#1A1625] text-center">
              Change Password
            </h2>
            <p className="mt-1 text-xs text-[#6B667D] text-center max-w-[260px] mx-auto leading-relaxed">
              For your security, please change the temporary password.
            </p>

            <form onSubmit={handleForgotPasswordSubmit} className="mt-4 space-y-2.5">
              <div className="flex items-center gap-2.5 border border-[#E2DFF0] rounded-lg px-3.5 py-2 focus-within:border-[#6314CE] focus-within:ring-2 focus-within:ring-[#6314CE]/15 transition">
                <User className="w-4 h-4 text-[#7C7692] shrink-0" />
                <input
                  type="text"
                  placeholder="Email or Username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-sm text-[#1A1625] placeholder:text-[#8E89A0] bg-transparent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E1B2E] mb-1">
                  Current Password
                </label>
                <div className="flex items-center gap-2.5 border border-[#E2DFF0] rounded-lg px-3.5 py-2 focus-within:border-[#6314CE] focus-within:ring-2 focus-within:ring-[#6314CE]/15 transition">
                  <Lock className="w-4 h-4 text-[#7C7692] shrink-0" />
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    placeholder="Enter current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full text-sm text-[#1A1625] placeholder:text-[#8E89A0] bg-transparent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                    aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                    className="text-[#7C7692] hover:text-[#1A1625] cursor-pointer shrink-0"
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E1B2E] mb-1.5">
                  New Password
                </label>
                <div className="flex items-center gap-2.5 border border-[#E2DFF0] rounded-lg px-3.5 py-2 focus-within:border-[#6314CE] focus-within:ring-2 focus-within:ring-[#6314CE]/15 transition">
                  <Lock className="w-4 h-4 text-[#7C7692] shrink-0" />
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full text-sm text-[#1A1625] placeholder:text-[#8E89A0] bg-transparent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                    className="text-[#7C7692] hover:text-[#1A1625] cursor-pointer shrink-0"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1.5">
                  {passwordRules.map((rule) => (
                    <div
                      key={rule.label}
                      className={`flex items-center gap-1 text-[11px] ${rule.valid ? 'text-[#16A34A] font-medium' : 'text-[#6B667D]'
                        }`}
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${rule.valid ? 'text-[#16A34A]' : 'text-[#9A95AD]'
                          }`}
                      />
                      <span>{rule.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E1B2E] mb-1.5">
                  Confirm New Password
                </label>
                <div className="flex items-center gap-2.5 border border-[#E2DFF0] rounded-lg px-3.5 py-2 focus-within:border-[#6314CE] focus-within:ring-2 focus-within:ring-[#6314CE]/15 transition">
                  <Lock className="w-4 h-4 text-[#7C7692] shrink-0" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Re-enter new password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="w-full text-sm text-[#1A1625] placeholder:text-[#8E89A0] bg-transparent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    className="text-[#7C7692] hover:text-[#1A1625] cursor-pointer shrink-0"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-[#6314CE] hover:bg-[#5410B2] text-white font-semibold text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-md shadow-[#6314CE]/25 transition cursor-pointer"
              >
                <span>Sign in</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative min-h-screen lg:h-screen w-full overflow-x-hidden lg:overflow-hidden bg-[#ECE6FA] bg-cover bg-center bg-no-repeat flex items-center justify-center px-6 py-6 lg:px-14 lg:py-4"
      style={{ backgroundImage: "url('/images/login_image.png')" }}
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
        <div className="w-full lg:w-[50%] flex flex-col items-start lg:self-start lg:-mt-12 lg:pl-24">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7B2CBF] to-[#5B12B8] flex items-center justify-center shadow-md shadow-[#5B12B8]/25">
              <LayoutGrid className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-[#1A1625] leading-tight">
                GK-HRMS
              </p>
              <p className="text-[10px] font-medium tracking-[0.12em] text-[#5C5870] uppercase">
                Employee Management Platform
              </p>
            </div>
          </div>

          <h1 className="mt-3.5 text-2xl sm:text-[26px] font-bold text-[#1A1625] tracking-tight">
            Welcome <span className="text-[#6314CE]">Back</span>
          </h1>
          <p className="mt-1 text-[12.5px] text-[#4F4A63] leading-snug max-w-md">
            Access your workspace to manage people, work, performance, and organizational operations.
          </p>

          <div className="mt-3.5 space-y-2.5">
            {FEATURE_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/85 backdrop-blur-sm shadow-sm flex items-center justify-center shrink-0 text-[#6314CE]">
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <div>
                    <h2 className="text-[13px] font-semibold text-[#1E1B2E] leading-tight">
                      {item.title}
                    </h2>
                    <p className="text-[11.5px] text-[#5C5870] mt-0.5 leading-snug">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(68,26,138,0.18)] p-6 sm:p-7">
          <div className="w-11 h-11 rounded-xl bg-[#F3ECFF] flex items-center justify-center mx-auto text-[#6314CE]">
            <LayoutGrid className="w-5 h-5" strokeWidth={2} />
          </div>

          <h2 className="mt-3.5 text-xl font-bold text-[#1A1625] text-center">
            Welcome to GK-HRMS
          </h2>
          <p className="mt-1 text-xs text-[#6B667D] text-center">
            Sign in using your registered credentials to continue.
          </p>

          <form onSubmit={handleLogin} className="mt-4 space-y-3">
            <div className="flex items-center gap-2.5 border border-[#E2DFF0] rounded-lg px-3.5 py-2 focus-within:border-[#6314CE] focus-within:ring-2 focus-within:ring-[#6314CE]/15 transition">
              <User className="w-4 h-4 text-[#7C7692] shrink-0" />
              <input
                type="text"
                placeholder="Email or Username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-sm text-[#1A1625] placeholder:text-[#8E89A0] bg-transparent focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5 border border-[#E2DFF0] rounded-lg px-3.5 py-2 focus-within:border-[#6314CE] focus-within:ring-2 focus-within:ring-[#6314CE]/15 transition">
              <Lock className="w-4 h-4 text-[#7C7692] shrink-0" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-sm text-[#1A1625] placeholder:text-[#8E89A0] bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-[#7C7692] hover:text-[#1A1625] cursor-pointer shrink-0"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex justify-end -mt-1">
              <button
                type="button"
                onClick={() => router.push('/login?step=forgot-password')}
                className="text-xs font-medium text-[#6314CE] hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer select-none pt-0.5">
              <button
                type="button"
                role="checkbox"
                aria-checked={rememberMe}
                onClick={() => setRememberMe((prev) => !prev)}
                className={`w-4 h-4 rounded flex items-center justify-center border transition cursor-pointer ${rememberMe
                  ? 'bg-[#6314CE] border-[#6314CE] text-white'
                  : 'bg-white border-[#D0CBE0] text-transparent'
                  }`}
              >
                <Check className="w-3 h-3" strokeWidth={3} />
              </button>
              <span className="text-xs font-medium text-[#3D3850]">Remember me</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-1 bg-[#6314CE] hover:bg-[#5410B2] text-white font-semibold text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-md shadow-[#6314CE]/25 transition cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? 'Signing in...' : 'Sign in'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-4 pt-3.5 border-t border-[#F0EEF7] flex items-center justify-center gap-1.5 text-[11px] text-[#7C7692]">
            <Shield className="w-3.5 h-3.5 text-[#8E89A0]" />
            <span>Secure access to your GK-HRMS workspace</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Login() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  )
}

/*
'use client'
import { useState, useRef } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { origin } from '@/api-requests/config'
import { sendOtp, verifyOtp } from '@/api-requests/employeeApi'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState(['', '', '', ''])
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  const handleSendOtp = async () => {
    if (!email) return alert('Enter your email')
    try {
      setLoading(true)
      const data = await sendOtp(email)
      console.log(data)
      setOtpSent(true)
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to send OTP')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async () => {
    const otpValue = otp.join('')
    if (otpValue.length !== 4) return alert('Enter valid OTP')

    try {
      setLoading(true)
      const data = await verifyOtp(email, otpValue)
      console.log(data)
      const employeeId = data.employeeId
      router.push(`/setpassword?employeeId=${employeeId}`)
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to verify OTP')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-green-00 h-screen flex items-center justify-center">
      <div className="bg-white h-full w-full flex">
        <div className="bg-red-00 w-[50%] h-full flex items-center justify-center">
          <div className="bg-white w-[65%] p-3 flex flex-col items-start justify-between rounded-lg shadow-md">
            <p className="text-black">LOGO</p>
            <div className="bg-blue-00 w-full h-[90%] flex flex-col items-center">
              <h2 className="text-[#323232] font-semibold text-lg">Login</h2>

              <div className="flex flex-col w-full mt-2">
                <label className="mb-1 text-sm font-medium text-[#323232]">Email</label>
                <input
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleSendOtp()
                    }
                  }}
                  className="border rounded-md px-3 py-2 border-[#AFAFAF] text-[#777777] text-sm focus:outline-none"
                />
              </div>

              {!otpSent && (
                <button
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="w-full mt-3 bg-[#874DE6] text-white py-2 rounded-md text-sm font-medium"
                >
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                </button>
              )}

              {otpSent && (
                <>
                  <div className="flex flex-col w-full mt-4">
                    <label className="mb-1 text-sm font-medium text-[#323232]">OTP</label>
                    <div className="flex space-x-2">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <input
                          key={i}
                          ref={(el) => { inputRefs.current[i] = el }}
                          value={otp[i]}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const val = e.target.value.replace(/\D/g, '')
                            setOtp((prev) => prev.map((v, idx) => (idx === i ? val : v)))

                            if (val && i < 3) {
                              inputRefs.current[i + 1]?.focus()
                            }
                          }}
                          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                            if (e.key === 'Backspace' && !otp[i] && i > 0) {
                              inputRefs.current[i - 1]?.focus()
                            }
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleVerifyOtp();
                            }
                          }}
                          maxLength={1}
                          className="w-10 h-10 text-black text-sm text-center border rounded-md border-[#AFAFAF] text-lg focus:outline-none"
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleVerifyOtp}
                    disabled={loading}
                    className="w-full mt-4 bg-[#874DE6] text-white py-2 rounded-md text-sm font-medium cursor-pointer"
                  >
                    {loading ? 'Verifying...' : 'Verify OTP'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="bg-[#F6F0FF] h-full w-[50%] flex items-center justify-center">
          <img src="/images/Login.png" alt="" className="h-[100%]" />
        </div>
      </div>
    </div>
  )
}
*/
