import React, { useState } from 'react';
import {
  Home,
  CreditCard,
  UserSquare2,
  ShieldCheck,
  KeyRound,
  Share2,
  Lock,
  Users,
  HomeIcon,
  Cloud,
  Search,
  Pencil,
  SlidersHorizontal,
  Crown,
} from 'lucide-react';

const SIDEBAR_ITEMS = [
  { key: 'home', label: 'Home', icon: Home, color: '#4f46e5' },
  { key: 'payments', label: 'Subscription', icon: Crown, color: '#7c3aed' },
  { key: 'personal', label: 'Personal info', icon: UserSquare2, color: '#10b981' },
  { key: 'security', label: 'Security & sign-in', icon: ShieldCheck, color: '#06b6d4' },
  { key: 'password', label: 'Password & keys', icon: KeyRound, color: '#2563eb' },
  { key: 'people', label: 'People & sharing', icon: Users, color: '#ec4899' },
];

const QUICK_CHIPS = ['My password', 'Linked Devices', 'Password Manager', 'My Activity', 'Email'];

export default function ManageAccountView({ partnerDetails }) {
  const [active, setActive] = useState('home');
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState('');
  const [twoFactor, setTwoFactor] = useState(true);
  const [savedMsg, setSavedMsg] = useState('');
  const [planTab, setPlanTab] = useState('secondary');
  const [selectedPlan, setSelectedPlan] = useState('starter');
  const [profileForm, setProfileForm] = useState({
    name: partnerDetails?.name || 'Business Partner',
    email: partnerDetails?.email || 'partner@sart.com',
    phone: partnerDetails?.phone || '+91 98765 43210',
    accountType: partnerDetails?.accountType || 'Primary Business',
  });

  const name = profileForm.name;
  const email = profileForm.email;
  const initial = name.charAt(0).toUpperCase();

  const flashSaved = (msg) => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(''), 2500);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex bg-[#f8fafc]">
      {/* Left Sidebar */}
      <aside
        className={`${
          collapsed ? 'w-[72px] p-3' : 'w-64 p-4'
        } bg-white border-r border-slate-200 flex-shrink-0 transition-all duration-200`}
      >
        <div
          className={`flex items-center ${
            collapsed ? 'justify-center' : 'justify-between px-2'
          } pb-4 mb-2`}
        >
          {!collapsed && <h2 className="text-base font-bold text-slate-900">My Account</h2>}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
        <nav className="space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.key;
            return (
              <button
                key={item.key}
                type="button"
                title={item.label}
                onClick={() => setActive(item.key)}
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'gap-3 px-3'
                } py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] text-white shadow-md'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: isActive ? '#ffffff' : item.color,
                    color: isActive ? item.color : '#ffffff',
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {savedMsg && (
          <div className="max-w-2xl mx-auto mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
            {savedMsg}
          </div>
        )}

        {active === 'home' && (
          <div className="h-full flex flex-col items-center justify-center">
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#0f766e] to-[#0d9488] text-white flex items-center justify-center text-4xl font-semibold shadow-lg mb-4">
              {initial}
              <span className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-white text-slate-700 shadow flex items-center justify-center">
                <Pencil className="w-3.5 h-3.5" />
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-wide text-center">
              {name}
            </h1>
            <p className="text-sm text-slate-500 mt-1 mb-6">{email}</p>

            <div className="w-full max-w-xl relative mb-5">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your account settings..."
                className="w-full bg-white border border-slate-200 rounded-full pl-11 pr-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setActive(chip === 'Email' ? 'personal' : 'security')}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-sm cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {active === 'personal' && (
          <div className="max-w-3xl mx-auto space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Personal info</h2>
              <p className="text-sm text-slate-600 mt-1">
                Basic info, like your name and photo, that you use on SART services.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 hover:bg-slate-50">
                <div className="flex items-center gap-4">
                  <span className="w-9 h-9 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0">
                    <UserSquare2 className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Profile picture</p>
                    <p className="text-xs text-slate-500">A photo helps personalize your account</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-sm">
                  {initial}
                </div>
              </div>

              <div className="flex items-center justify-between px-5 py-4 hover:bg-slate-50">
                <div className="flex items-center gap-4 flex-1">
                  <span className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                    <UserSquare2 className="w-4 h-4" />
                  </span>
                  <div className="flex-1 max-w-md">
                    <p className="text-xs font-medium text-slate-500">Name</p>
                    <input
                      className="w-full text-sm font-semibold text-slate-900 bg-transparent border-b border-transparent focus:border-indigo-500 focus:outline-none py-0.5"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    />
                  </div>
                </div>
                <span className="text-slate-400 text-sm">&gt;</span>
              </div>

              <div className="flex items-center justify-between px-5 py-4 hover:bg-slate-50">
                <div className="flex items-center gap-4 flex-1">
                  <span className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                    <Share2 className="w-4 h-4" />
                  </span>
                  <div className="flex-1 max-w-md">
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <input
                      className="w-full text-sm font-semibold text-slate-900 bg-transparent border-b border-transparent focus:border-indigo-500 focus:outline-none py-0.5"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    />
                  </div>
                </div>
                <span className="text-slate-400 text-sm">&gt;</span>
              </div>

              <div className="flex items-center justify-between px-5 py-4 hover:bg-slate-50">
                <div className="flex items-center gap-4 flex-1">
                  <span className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div className="flex-1 max-w-md">
                    <p className="text-xs font-medium text-slate-500">Phone</p>
                    <input
                      className="w-full text-sm font-semibold text-slate-900 bg-transparent border-b border-transparent focus:border-indigo-500 focus:outline-none py-0.5"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    />
                  </div>
                </div>
                <span className="text-slate-400 text-sm">&gt;</span>
              </div>

              <div className="flex items-center justify-between px-5 py-4 hover:bg-slate-50">
                <div className="flex items-center gap-4">
                  <span className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
                    <Home className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Account Type</p>
                    <p className="text-sm font-semibold text-slate-900">{profileForm.accountType}</p>
                  </div>
                </div>
                <span className="text-slate-400 text-sm">&gt;</span>
              </div>

              <button
                type="button"
                onClick={() => setActive('password')}
                className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 text-left cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <span className="w-9 h-9 rounded-full bg-indigo-700 text-white flex items-center justify-center flex-shrink-0">
                    <KeyRound className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Password</p>
                    <p className="text-xs text-slate-500">Manage your account password</p>
                  </div>
                </div>
                <span className="text-slate-400 text-sm">&gt;</span>
              </button>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => flashSaved('Personal info saved!')}
                className="px-5 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer hover:bg-indigo-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {active === 'payments' && (
          <div className="max-w-5xl mx-auto space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Subscriptions &amp; Fleet Plans</h2>
              <p className="text-sm text-slate-600 mt-1">
                Choose a plan to add more vehicles to your fleet. No GSTIN required for Secondary / Individual plans.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setPlanTab('secondary')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  planTab === 'secondary' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Secondary Plans (No GST Required)
              </button>
              <button
                type="button"
                onClick={() => setPlanTab('business')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  planTab === 'business' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Business Plans (GST Invoice Available)
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Free / Starter */}
              <div className="rounded-2xl bg-[#1a1040] text-white p-6 flex flex-col justify-between border border-indigo-900/60 shadow-lg">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold">Free / Starter</h3>
                      <p className="text-xs text-indigo-200">Individual Owners (Secondary)</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <div>
                      <span className="text-3xl font-extrabold">₹0</span>
                      <span className="text-xs text-indigo-200 ml-1">/ Free Forever</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-[11px] font-semibold">
                      Up to 2 Vehicles
                    </span>
                  </div>
                  <p className="mt-4 text-xs text-indigo-100">
                    <span className="font-semibold">Verification:</span> PAN + RC Book (No GST)
                  </p>
                  <div className="mt-4 space-y-1.5 text-xs text-indigo-100">
                    <p className="font-semibold text-white">Key Features</p>
                    <p>• Add up to 2 vehicles</p>
                    <p>• Basic fleet tracking</p>
                    <p>• Standard search listing</p>
                    <p>• 24/7 self-service support</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlan('starter');
                    flashSaved('Free / Starter plan active');
                  }}
                  className={`mt-6 w-full py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    selectedPlan === 'starter'
                      ? 'bg-white/10 border-white/30 text-white'
                      : 'bg-white text-indigo-950 border-white hover:bg-indigo-50'
                  }`}
                >
                  {selectedPlan === 'starter' ? 'Current Plan' : 'Switch to Starter'}
                </button>
              </div>

              {/* Secondary Plus */}
              <div className="rounded-2xl bg-gradient-to-b from-[#3b2894] to-[#261869] text-white p-6 flex flex-col justify-between border-2 border-indigo-400 shadow-xl">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold">Secondary Plus</h3>
                      <p className="text-xs text-indigo-200">Small Fleets &amp; Used Vehicles</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-bold">
                      No GST
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <div>
                      <span className="text-3xl font-extrabold">₹499</span>
                      <span className="text-xs text-indigo-200 ml-1">/ month</span>
                      <p className="text-[11px] text-indigo-200">or ₹1,299 / quarterly (Manual pay)</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-blue-500/30 text-blue-200 text-[11px] font-semibold">
                      Up to 5 Vehicles
                    </span>
                  </div>
                  <p className="mt-4 text-xs text-indigo-100">
                    <span className="font-semibold">Verification:</span> PAN + Masked Aadhaar / DL + RC
                  </p>
                  <div className="mt-4 space-y-1.5 text-xs text-indigo-100">
                    <p className="font-semibold text-white">Key Features</p>
                    <p>• Add up to 5 vehicles</p>
                    <p>• Priority vehicle listings</p>
                    <p>• Extra driver assignment</p>
                    <p>• Manual pay (UPI / Card)</p>
                    <p>• Priority phone support</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlan('plus');
                    flashSaved('Secondary Plus plan selected!');
                  }}
                  className="mt-6 w-full py-2.5 rounded-xl bg-white text-indigo-900 text-xs font-bold hover:bg-indigo-50 transition-all cursor-pointer"
                >
                  {selectedPlan === 'plus' ? 'Current Plan' : 'Subscribe Now'}
                </button>
              </div>

              {/* SART Business Pro */}
              <div className="rounded-2xl bg-[#1a1040] text-white p-6 flex flex-col justify-between border border-indigo-900/60 shadow-lg">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold">SART Business Pro</h3>
                      <p className="text-xs text-indigo-200">Registered Agencies &amp; Operators</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 text-[10px] font-semibold">
                      GST Invoice • ITC
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <div>
                      <span className="text-3xl font-extrabold">₹1,499</span>
                      <span className="text-xs text-indigo-200 ml-1">/ month</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-[11px] font-semibold">
                      15 to 50+ Vehicles
                    </span>
                  </div>
                  <p className="mt-4 text-xs text-indigo-100">
                    <span className="font-semibold">Verification:</span> GSTIN + Business Docs
                  </p>
                  <div className="mt-4 space-y-1.5 text-xs text-indigo-100">
                    <p className="font-semibold text-white">Key Features</p>
                    <p>• 15–50+ vehicles (bulk upload)</p>
                    <p>• B2B GST tax invoices with ITC</p>
                    <p>• Advanced telematics &amp; routes</p>
                    <p>• Multi-driver dispatch</p>
                    <p>• Dedicated account manager</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlan('pro');
                    flashSaved('SART Business Pro plan selected!');
                  }}
                  className="mt-6 w-full py-2.5 rounded-xl bg-white text-indigo-950 text-xs font-bold hover:bg-indigo-50 transition-all cursor-pointer"
                >
                  {selectedPlan === 'pro' ? 'Current Plan' : 'Upgrade to Pro'}
                </button>
              </div>
            </div>

            {/* Vehicle Slot Add-On */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Vehicle Slot Add-On (No GST Required)</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Need extra space? Add +1, +3, or +5 vehicles with pay-per-slot / 30-day validity.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {['+1 Vehicle', '+3 Vehicles', '+5 Vehicles'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => flashSaved(`${slot} add-on selected (30-day validity)`)}
                    className="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 text-xs font-semibold hover:bg-indigo-100 cursor-pointer"
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Compliance & Tax Notes */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900">RTO, GST, Aadhaar &amp; TDS Compliance</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="font-semibold text-slate-900">1. RTO &amp; Motor Vehicles Act</p>
                  <p className="mt-1">Rentals &amp; Carriers require commercial (yellow-board) or Rent-a-Cab/Bike permits. Buy &amp; Sell allows personal white-board vehicles.</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="font-semibold text-slate-900">2. GST Rules (18% B2C &amp; Sec 9(5))</p>
                  <p className="mt-1">18% GST applies on subscription/slot fees via B2C tax invoice even without buyer GSTIN. Sec 9(5) applies to passenger rental payouts.</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="font-semibold text-slate-900">3. Aadhaar Collection (UIDAI)</p>
                  <p className="mt-1">Only Masked Aadhaar (first 8 digits hidden), DigiLocker eKYC, or PAN + Driving License is accepted—raw Aadhaar is never stored.</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="font-semibold text-slate-900">4. Income Tax TDS (Sec 194-O)</p>
                  <p className="mt-1">0.1% TDS applies on gross payouts only if SART collects booking/sale money and payouts exceed ₹5 lakh/year.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {active === 'security' && (
          <div className="max-w-2xl mx-auto space-y-5">
            <h2 className="text-xl font-bold text-slate-900">Security &amp; sign-in</h2>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3 shadow-sm">
              <span className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">You have security tips</p>
                <p className="text-xs text-slate-500">Your account is protected. Review your sign-in methods and active devices below.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 shadow-sm">
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">2-Step Verification</p>
                  <p className="text-xs text-slate-500">Protect your business account with OTP sign-in.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTwoFactor((v) => !v);
                    flashSaved('2-Step Verification updated.');
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${twoFactor ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}`}
                >
                  {twoFactor ? 'On' : 'Off'}
                </button>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">Recovery phone</p>
                  <p className="text-xs text-slate-500">{profileForm.phone || 'Not set'}</p>
                </div>
                <button type="button" onClick={() => setActive('personal')} className="text-xs text-indigo-600 font-semibold cursor-pointer">Edit</button>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">Recovery email</p>
                  <p className="text-xs text-slate-500">{profileForm.email || 'Not set'}</p>
                </div>
                <button type="button" onClick={() => setActive('personal')} className="text-xs text-indigo-600 font-semibold cursor-pointer">Edit</button>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">Password</p>
                  <p className="text-xs text-slate-500">Last changed recently</p>
                </div>
                <button type="button" onClick={() => setActive('password')} className="text-xs text-indigo-600 font-semibold cursor-pointer">Change</button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Your devices</h3>
                  <p className="text-xs text-slate-500">Where you&apos;re signed in with {profileForm.email}</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">1 active</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-slate-900">
                    {typeof navigator !== 'undefined' && navigator.userAgent.includes('Windows') ? 'Windows Computer (Current Session)' : 'Current Browser Session'}
                  </p>
                  <p className="text-slate-500 mt-0.5">
                    Signed in now • {new Date().toLocaleString()}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">This device</span>
              </div>
            </div>
          </div>
        )}

        {active === 'password' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Password &amp; Keys</h2>
            <div className="space-y-3">
              <input type="password" placeholder="Current password" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
              <input type="password" placeholder="New password" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
              <button type="button" onClick={() => flashSaved('Password updated!')} className="px-5 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer">
                Update Password
              </button>
            </div>
          </div>
        )}

        {!['home', 'personal', 'payments', 'security', 'password'].includes(active) && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h2 className="text-lg font-bold text-slate-900 capitalize">
              {SIDEBAR_ITEMS.find((i) => i.key === active)?.label}
            </h2>
            <p className="text-sm text-slate-600">
              Manage your {SIDEBAR_ITEMS.find((i) => i.key === active)?.label.toLowerCase()} preferences and connected business settings.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
