'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Layers,
  Crown,
  Users,
  Calendar,
  ChevronDown,
  ArrowRight,
  Pencil,
  Check,
  CheckCircle2,
} from 'lucide-react'

type SetupStep = 'company-information' | 'address-details' | 'plan-summary'

const STEPS: { id: SetupStep; number: number; label: string }[] = [
  { id: 'company-information', number: 1, label: 'Company Information' },
  { id: 'address-details', number: 2, label: 'Address Details' },
  { id: 'plan-summary', number: 3, label: 'Plan Summary' },
]

function CompanySetupContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rawStep = searchParams.get('step')
  const activeStep: SetupStep =
    rawStep === 'address-details' || rawStep === 'plan-summary'
      ? rawStep
      : 'company-information'

  const [editingCompany, setEditingCompany] = useState(false)
  const [editingAddress, setEditingAddress] = useState(false)

  const [companyInfo, setCompanyInfo] = useState({
    name: 'Global Kontrol Systems Pvt. Ltd.',
    code: 'GK001',
    industry: 'IT Services',
    email: 'contact@gkcontrols.com',
    phone: '+91 98765 43210',
    website: 'www.gkcontrols.com',
  })

  const [addressInfo, setAddressInfo] = useState({
    country: 'India',
    state: 'Telangana',
    city: 'Hyderabad',
    completeAddress: 'Plot No. 123, Hitech City, Madhapur, Hyderabad - 500081',
  })

  const goToStep = (step: SetupStep) => {
    router.push(`/chairman/company-setup?step=${step}`)
  }

  const handleBack = () => {
    if (activeStep === 'plan-summary') {
      goToStep('address-details')
      return
    }
    if (activeStep === 'address-details') {
      goToStep('company-information')
      return
    }
    router.push('/login')
  }

  const handleSaveAndContinue = () => {
    setEditingCompany(false)
    setEditingAddress(false)

    if (activeStep === 'company-information') {
      goToStep('address-details')
      return
    }
    if (activeStep === 'address-details') {
      goToStep('plan-summary')
      return
    }
    router.push('/chairman/dashboard')
  }

  const companyInputClass = (editable: boolean) =>
    `w-full text-xs text-[#1A1625] rounded-lg px-3 py-2 border transition focus:outline-none ${
      editable
        ? 'bg-white border-[#6314CE] ring-2 ring-[#6314CE]/10'
        : 'bg-[#F7F6FB] border-[#EAE7F5] cursor-default'
    }`

  return (
    <div className="min-h-screen lg:h-screen w-full flex flex-col lg:flex-row overflow-x-hidden lg:overflow-hidden bg-[#ECE8FA]">
      <aside
        className="w-full lg:w-[270px] xl:w-[290px] shrink-0 relative overflow-hidden bg-[#E5DDFB] bg-cover bg-bottom bg-no-repeat p-6 lg:p-7 flex flex-col"
        style={{ backgroundImage: "url('/images/company_setup.png')" }}
      >
        <div className="relative z-10">
          <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#6314CE]">
            <Building2 className="w-5 h-5" />
          </div>

          <h1 className="mt-4 text-xl font-bold text-[#1A1625] tracking-tight">
            Company Setup
          </h1>
          <p className="mt-1.5 text-xs text-[#4F4A63] leading-relaxed">
            Review your company details and confirm the information to complete the setup.
          </p>

          <nav aria-label="Company setup steps" className="mt-7 space-y-2">
            {STEPS.map((step) => {
              const isActive = activeStep === step.id
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => goToStep(step.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-full text-left transition cursor-pointer ${
                    isActive
                      ? 'bg-white/80 backdrop-blur-sm shadow-sm'
                      : 'hover:bg-white/40'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                      isActive
                        ? 'bg-[#6314CE] text-white'
                        : 'bg-white/85 text-[#6B667D] border border-[#DDD7F0]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`text-xs ${
                      isActive
                        ? 'font-semibold text-[#6314CE]'
                        : 'font-medium text-[#4F4A63]'
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>
      </aside>

      <main className="flex-1 h-full overflow-y-auto bg-[#F0ECFC]/90 px-5 py-5 sm:px-8 sm:py-6 flex flex-col justify-between">
        <div className="max-w-5xl w-full mx-auto space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E7E0FA] flex items-center justify-center text-[#6314CE] shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#1A1625] leading-tight">
                Welcome to GK-HRMS
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                Let&apos;s review your company details. The information has been added by the administrator. You can verify and confirm to continue.
              </p>
            </div>
          </div>

          <section
            className={`bg-white rounded-2xl p-4 sm:p-5 shadow-sm border transition ${
              activeStep === 'company-information'
                ? 'border-[#C9B6F7] ring-1 ring-[#6314CE]/15'
                : 'border-[#ECE9F6]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F3ECFF] flex items-center justify-center text-[#6314CE]">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-[#1A1625]">Company Information</h3>
              </div>

              <button
                type="button"
                onClick={() => setEditingCompany((prev) => !prev)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                  editingCompany
                    ? 'bg-[#6314CE] border-[#6314CE] text-white'
                    : 'bg-white border-[#E2DFF0] text-[#6314CE] hover:bg-[#F5F0FF]'
                }`}
              >
                {editingCompany ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </>
                ) : (
                  <>
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3.5 grid grid-cols-1 md:grid-cols-12 gap-3.5">
              <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building2 className="w-3.5 h-3.5 text-[#7C7692] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      readOnly={!editingCompany}
                      value={companyInfo.name}
                      onChange={(e) =>
                        setCompanyInfo((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className={`${companyInputClass(editingCompany)} pl-8`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                    Company Code
                  </label>
                  <input
                    type="text"
                    readOnly={!editingCompany}
                    value={companyInfo.code}
                    onChange={(e) =>
                      setCompanyInfo((prev) => ({ ...prev, code: e.target.value }))
                    }
                    className={companyInputClass(editingCompany)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                    Industry
                  </label>
                  <input
                    type="text"
                    readOnly={!editingCompany}
                    value={companyInfo.industry}
                    onChange={(e) =>
                      setCompanyInfo((prev) => ({ ...prev, industry: e.target.value }))
                    }
                    className={companyInputClass(editingCompany)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                    Company Email
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#7C7692] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      readOnly={!editingCompany}
                      value={companyInfo.email}
                      onChange={(e) =>
                        setCompanyInfo((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className={`${companyInputClass(editingCompany)} pl-8`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-[#7C7692] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      readOnly={!editingCompany}
                      value={companyInfo.phone}
                      onChange={(e) =>
                        setCompanyInfo((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className={`${companyInputClass(editingCompany)} pl-8`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                    Website
                  </label>
                  <div className="relative">
                    <Globe className="w-3.5 h-3.5 text-[#7C7692] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      readOnly={!editingCompany}
                      value={companyInfo.website}
                      onChange={(e) =>
                        setCompanyInfo((prev) => ({ ...prev, website: e.target.value }))
                      }
                      className={`${companyInputClass(editingCompany)} pl-8`}
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-3 flex flex-col">
                <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                  Company Logo
                </label>
                <div className="flex-1 border border-[#E7E4F3] rounded-xl p-3 flex flex-col items-center justify-center bg-[#FAFAFD] min-h-[100px]">
                  <img
                    src="/images/gkLogo.png"
                    alt="Company Logo"
                    className="h-10 w-auto object-contain rounded-lg"
                  />
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#16A34A]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Logo Added
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section
            className={`bg-white rounded-2xl p-4 sm:p-5 shadow-sm border transition ${
              activeStep === 'address-details'
                ? 'border-[#C9B6F7] ring-1 ring-[#6314CE]/15'
                : 'border-[#ECE9F6]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F3ECFF] flex items-center justify-center text-[#6314CE]">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-[#1A1625]">Address</h3>
              </div>

              <button
                type="button"
                onClick={() => setEditingAddress((prev) => !prev)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                  editingAddress
                    ? 'bg-[#6314CE] border-[#6314CE] text-white'
                    : 'bg-white border-[#E2DFF0] text-[#6314CE] hover:bg-[#F5F0FF]'
                }`}
              >
                {editingAddress ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </>
                ) : (
                  <>
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                  Country
                </label>
                <div className="relative">
                  <input
                    type="text"
                    readOnly={!editingAddress}
                    value={addressInfo.country}
                    onChange={(e) =>
                      setAddressInfo((prev) => ({ ...prev, country: e.target.value }))
                    }
                    className={`${companyInputClass(editingAddress)} pr-8`}
                  />
                  <ChevronDown className="w-3.5 h-3.5 text-[#7C7692] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                  State
                </label>
                <div className="relative">
                  <input
                    type="text"
                    readOnly={!editingAddress}
                    value={addressInfo.state}
                    onChange={(e) =>
                      setAddressInfo((prev) => ({ ...prev, state: e.target.value }))
                    }
                    className={`${companyInputClass(editingAddress)} pr-8`}
                  />
                  <ChevronDown className="w-3.5 h-3.5 text-[#7C7692] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                  City
                </label>
                <div className="relative">
                  <input
                    type="text"
                    readOnly={!editingAddress}
                    value={addressInfo.city}
                    onChange={(e) =>
                      setAddressInfo((prev) => ({ ...prev, city: e.target.value }))
                    }
                    className={`${companyInputClass(editingAddress)} pr-8`}
                  />
                  <ChevronDown className="w-3.5 h-3.5 text-[#7C7692] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="mt-3">
              <label className="block text-[11px] font-semibold text-[#3D3850] mb-1">
                Complete Address
              </label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-[#7C7692] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  readOnly={!editingAddress}
                  value={addressInfo.completeAddress}
                  onChange={(e) =>
                    setAddressInfo((prev) => ({
                      ...prev,
                      completeAddress: e.target.value,
                    }))
                  }
                  className={`${companyInputClass(editingAddress)} pl-8`}
                />
              </div>
            </div>
          </section>

          <section
            className={`bg-white rounded-2xl p-4 sm:p-5 shadow-sm border transition ${
              activeStep === 'plan-summary'
                ? 'border-[#C9B6F7] ring-1 ring-[#6314CE]/15'
                : 'border-[#ECE9F6]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#F3ECFF] flex items-center justify-center text-[#6314CE]">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-[#1A1625]">Plan Summary</h3>
            </div>

            <div className="mt-3 bg-[#F8F7FC] border border-[#ECEAF6] rounded-xl px-4 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] flex items-center justify-center text-[#D97706] shrink-0">
                  <Crown className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#1A1625]">Enterprise Plan</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[10px] font-semibold">
                      Active
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#6B667D] mt-0.5">
                    A complete HRMS solution for your organization
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 md:border-l md:border-[#E6E3F2] md:pl-6">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#6314CE]" />
                  <div>
                    <p className="text-[10px] text-[#6B667D]">Employee Limit</p>
                    <p className="text-xs font-bold text-[#1A1625]">1,000</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#6314CE]" />
                  <div>
                    <p className="text-[10px] text-[#6B667D]">Billing Cycle</p>
                    <p className="text-xs font-bold text-[#1A1625]">Annual</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#6314CE]" />
                  <div>
                    <p className="text-[10px] text-[#6B667D]">Valid Till</p>
                    <p className="text-xs font-bold text-[#1A1625]">28 Dec 2027</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="pt-1 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="bg-white border border-[#E2DFF0] text-[#1A1625] hover:bg-[#F7F6FB] text-xs font-semibold px-5 py-2.5 rounded-lg transition cursor-pointer"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleSaveAndContinue}
              className="bg-[#6314CE] hover:bg-[#5410B2] text-white text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 shadow-md shadow-[#6314CE]/20 transition cursor-pointer"
            >
              <span>Save &amp; Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function CompanySetupPage() {
  return (
    <Suspense fallback={null}>
      <CompanySetupContent />
    </Suspense>
  )
}
