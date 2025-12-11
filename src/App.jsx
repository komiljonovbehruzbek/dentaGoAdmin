import React, { useState } from 'react';

// icons
import { Search, Home, UserCircle2, Calendar, Stethoscope, Users, Settings, LogOut, Edit2, Trash2, Bell, Menu, X, ChartNoAxesColumn, ChevronDown } from 'lucide-react';
import { FaCaretUp } from "react-icons/fa";

// images
import Vector12 from "./assets/Vector-13.png";
import Vector14 from "./assets/Vector-14.png";
import Group97 from "./assets/Group-97.png";
import Charts from "./assets/Charts.png";
import Chart from "./assets/Chart.png";

export default function App() {
  const technicians = [
    { id: 1, name: "Dr. Aliyev Jamshid", comDate: "12-Dek.2025", specialty: "Protezchi", phone: "+998 99 111-44-55", patients: 128, rating: 4.9, status: "Faol", date: "24-Yan.2025", color: "indigo", email: "j.aliyev@example.com" },
    { id: 2, name: "Dr. Karimov Maxmud", comDate: "12-Dek.2025", specialty: "Ortodont", phone: "+998 99 234-56-78", patients: 205, rating: 4.2, status: "Faol", date: "22-Dek.2025", color: "purple", email: "m.karimova@example.com" },
    { id: 3, name: "Dr. Rustamov Abbos", comDate: "12-Dek.2025", specialty: "Breketchi", phone: "+998 99 111-44-66", patients: 89, rating: 3.9, status: "Faol", date: "11-Sen.2025", color: "blue", email: "a.rustamov@example.com" },
    { id: 4, name: "Dr. Nazarova Dilnoza", comDate: "12-Dek.2025", specialty: "Vinir", phone: "+998 99 111-44-55", patients: 78, rating: 3.8, status: "Kutilmoqda", date: "10-Sen.2025", color: "pink", email: "d.nazarova@example.com" },
    { id: 5, name: "Dr. Tursunov Otabek", comDate: "12-Dek.2025", specialty: "Protezchi", phone: "+998 99 111-44-66", patients: 112, rating: 4.9, status: "Nofaol", date: "2-Avg.2025", color: "green", email: "o.tursunov@example.com" },
    { id: 6, name: "Dr. Aliyev Jamshid", comDate: "12-Dek.2025", specialty: "Breketchi", phone: "+998 99 111-44-56", patients: 225, rating: 4.7, status: "Faol", date: "1-Avg.2025", color: "yellow", email: "j.aliyev@example.com" },
  ];

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <div className="bg-gray-50 flex font-sans min-h-screen">

        {/* <div className="hidden md:block md:w-64"></div> */}

        <aside
          className={`fixed top-0 left-0 w-64 h-full flex justify-between flex-col bg-white shadow-lg z-50 transition-transform transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            } md:translate-x-0 md:relative md:flex`}
        >
          {isSidebarOpen && (
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden absolute top-4 right-4 text-gray-700 z-50"
            >
              <X className="w-6 h-6" />
            </button>
          )}

          <div className="py-6">
            <div className='pl-6'>
              <h1 className="text-3xl font-bold">Admin panel</h1>
              <p className="text-2xl text-gray-500 -mt-1">Zubtexnik</p>
            </div>
            <div className="mt-6">
              <div>
                {[
                  { icon: Home, label: "Bosh sahifa" },
                  { icon: UserCircle2, label: "Abob uskunalari bozori" },
                  { icon: Calendar, label: "Qabullar" },
                  { icon: Stethoscope, label: "Zubtexniklar", active: true },
                  { icon: Users, label: "Bemolar" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href="#"
                    className={`flex items-center gap-4 pl-6 py-3.5 text-gray-700 hover:bg-indigo-50 transition-all ${item.active
                      ? "bg-indigo-50 border-r-4 border-indigo-600 text-indigo-600 font-medium"
                      : ""
                      } ${item.danger ? "text-red-600 hover:bg-red-50" : ""}`}
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className='mb-6'>
            {[
              { icon: Settings, label: "Sozlamalar" },
              { icon: LogOut, label: "Chiqish", danger: true },
            ].map((item, i) => (
              <a
                key={i}
                href="#"
                className={`flex items-center gap-4 px-6 py-3.5 text-gray-700 hover:bg-indigo-50 transition-all ${item.active
                  ? "bg-indigo-50 border-r-4 border-indigo-600 text-indigo-600 font-medium"
                  : ""
                  } ${item.danger ? "text-red-600 hover:bg-red-50" : ""}`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </a>
            ))}
          </div>
        </aside>

        <div className="min-h-screen bg-[#ecf1ff] flex-1 overflow-x-hidden">

          <header className="px-4 md:px-8 py-5 flex items-center justify-between shadow-sm bg-white md:bg-transparent sticky top-0 z-40">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden text-gray-700"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">Tizim statistikasi va umumiy ma'lumotlar</p>
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-800">Zubtexniklar</h2>
            </div>

            <div className="flex items-center gap-3 sm:gap-6 bg-white border-10 border-white rounded-full">
              <div className="relative hidden sm:block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-12 py-2 w-40 sm:w-50 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                />
              </div>
              <Bell className='w-5 h-5 text-gray-400' />
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-linear-to-br from-indigo-500 to-purple-600 rounded-full ring-4 ring-indigo-100 "></div>
            </div>
          </header>

          <div className="px-4 md:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm p-3 border border-gray-100">
              <p className="text-xs sm:text-sm text-gray-500">Jami Zubtexniklar</p>
              <p className="text-2xl sm:text-4xl font-bold text-gray-800">225</p>
              <p className="text-xs sm:text-sm text-green-600 font-medium">+23ta</p>
            </div>
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm p-3 border border-gray-100">
              <p className="text-xs sm:text-sm text-gray-500">Faol</p>
              <p className="text-2xl sm:text-4xl font-bold text-gray-800">156</p>
            </div>
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm p-3 border border-gray-100">
              <p className="text-xs sm:text-sm text-gray-500">Kutilmoqda</p>
              <p className="text-2xl sm:text-4xl font-bold text-gray-800">34</p>
            </div>
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm p-3 border border-gray-100">
              <p className="text-xs sm:text-sm text-gray-500">Nofaol</p>
              <p className="text-2xl sm:text-4xl font-bold text-gray-800">35</p>
            </div>
          </div>

          <div className="px-4 md:px-8 pb-10">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-4 md:px-8 py-5">
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">Zubtexniklar Ro'yxati</h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full whitespace-nowrap">
                  <thead>
                    <tr>
                      <th className="px-4 md:px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Mavzu</th>
                      <th className="px-4 md:px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Mutaxassisligi</th>
                      <th className="px-4 md:px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Tel raqami</th>
                      <th className="px-4 md:px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Bemorlar</th>
                      <th className="px-4 md:px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Baho</th>
                      <th className="px-4 md:px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Holat</th>
                      <th className="px-4 md:px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Ro'yxatdan o'tgan sana</th>
                      <th className="px-4 md:px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Yakunlangan sana</th>
                      <th className="px-4 md:px-8 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Amallar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {technicians.map((tech) => (
                      <tr key={tech.id} className="hover:bg-indigo-50/30 transition">
                        <td className="px-4 md:px-8 py-4">
                          <div className="flex items-center gap-2 md:gap-4">
                            <div className={`w-8 h-8 rounded-full bg-${tech.color}-100 flex items-center justify-center ring-4 ring-${tech.color}-100/50`}>
                              <div className={`w-3 h-3 rounded-full bg-${tech.color}-500`}></div>
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-gray-900">{tech.name}</p>
                              <p className="text-xs text-gray-500">{tech.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 md:px-8 py-5 text-sm text-gray-600 font-medium">{tech.specialty}</td>
                        <td className="px-4 md:px-8 py-5 text-sm text-gray-600 font-medium">{tech.phone}</td>
                        <td className="px-4 md:px-8 py-5">
                          <span className="text-base font-bold text-gray-800">{tech.patients}</span>
                        </td>
                        <td className="px-4 md:px-8 py-5">
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-500 text-base">★</span>
                            <span className="font-semibold text-sm text-gray-800">{tech.rating}</span>
                          </div>
                        </td>
                        <td className="px-4 md:px-8 py-5">
                          <span className={`rounded-full text-xs font-semibold ${tech.status === "Faol" ? "text-green-700" :
                            tech.status === "Kutilmoqda" ? "text-yellow-700" :
                              "text-red-700"
                            }`}>
                            {tech.status}
                          </span>
                        </td>
                        <td className="px-4 md:px-8 py-5 text-sm text-gray-600">{tech.date}</td>
                        <td className="px-4 md:px-8 py-5 text-sm text-gray-600">{tech.comDate}</td>
                        <td className="px-4 md:px-8 py-5 text-right">
                          <div className="flex items-center justify-end gap-2 sm:gap-3">
                            <button className="text-indigo-600 hover:text-indigo-800 transition">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-800 transition">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-4 md:px-8 pb-5">
            <div className="bg-white rounded-2xl flex flex-col md:flex-row p-4 md:p-6">
              <div className="flex gap-4 md:gap-7 flex-col w-full md:w-1/3">
                <div className="w-max flex gap-2 items-center bg-gray-100 rounded-lg p-2 px-4">
                  <Calendar className='text-gray-500 w-4 h-4 md:w-5 md:h-5' />
                  <p className='text-sm text-gray-500'>Ushbu oyda</p>
                </div>
                <h1 className='text-3xl md:text-4xl font-bold'>
                  120 mln
                  <p className='text-sm text-gray-400 font-medium'>UZS kirim</p>
                </h1>
                <ul className='flex flex-row md:flex-col gap-4 md:gap-0'>
                  <li className='flex gap-1 items-center text-blue-700 font-semibold text-sm'>
                    <span className='block w-2 h-2 rounded-full bg-blue-700'></span>
                    Qabullar
                  </li>
                  <li className='flex gap-1 items-center text-blue-400 font-semibold text-sm'>
                    <span className='block w-2 h-2 rounded-full bg-blue-400'></span>
                    Yangi bermorlar
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-2/3 flex gap-4 md:gap-7 flex-col mt-6 md:mt-0">
                <div className="flex justify-end">
                  <div className="w-max bg-blue-50 rounded-lg flex items-center p-2">
                    <ChartNoAxesColumn className="text-blue-700 font-bold w-5 h-5" />
                  </div>
                </div>
                <div className="pt-5">
                  <div className="pb-5">
                    <img src={Group97} alt="..." className='m-auto transform translate-y-7 -translate-x-8 max-w-full h-auto' />
                    <img src={Vector12} alt="..." className='m-auto max-w-full h-auto' />
                    <img src={Vector14} alt="..." className='m-auto transform -translate-y-11 max-w-full h-auto' />
                  </div>
                  <ul className='flex justify-between px-2 sm:px-8 text-xs sm:text-sm'>
                    <li className='text-gray-400'>Sen</li>
                    <li className='text-gray-400'>Okt</li>
                    <li className='text-gray-400'>Noy</li>
                    <li className='text-gray-400'>Dek</li>
                    <li className='text-gray-400'>Yan</li>
                    <li className='text-gray-400'>Fev</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl flex justify-between flex-col p-4 md:p-6">
              <p className='flex items-center justify-between'>
                <span className='text-sm text-gray-400'>Haftalik qabullar</span>
                <span className='text-green-500 font-semibold flex gap-1 items-center text-sm'>
                  <FaCaretUp />
                  +2.45%
                </span>
              </p>
              <h2 className='flex gap-5 items-end text-3xl md:text-4xl font-bold'>
                432
                <span className='text-sm text-gray-400 font-normal'>tashriflar soni</span>
              </h2>
              <div className="pt-4 md:pt-6">
                <img src={Charts} alt="" className='max-w-full h-auto' />
                <ul className='flex justify-between pt-2 text-xs sm:text-sm'>
                  <li className='text-gray-400 font-medium'>52</li>
                  <li className='text-gray-400 font-medium'>32</li>
                  <li className='text-gray-400 font-medium'>45</li>
                  <li className='text-gray-400 font-medium'>47</li>
                  <li className='text-gray-400 font-medium'>32</li>
                  <li className='text-gray-400 font-medium'>33</li>
                  <li className='text-gray-400 font-medium'>29</li>
                </ul>
                <ul className='flex justify-between text-xs sm:text-sm'>
                  <li className='text-gray-400 font-medium'>Du</li>
                  <li className='text-gray-400 font-medium'>Se</li>
                  <li className='text-gray-400 font-medium'>Ch</li>
                  <li className='text-gray-400 font-medium'>Pa</li>
                  <li className='text-gray-400 font-medium'>Ju</li>
                  <li className='text-gray-400 font-medium'>Sh</li>
                  <li className='text-gray-400 font-medium'>Ya</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl flex justify-between flex-col p-4 md:p-6 md:col-span-2">
              <h2 className='flex items-center justify-between'>
                <span className='text-base sm:text-lg font-semibold'>Asbob uskunalar statistikasi</span>
                <span className='flex gap-3 items-center text-gray-400 cursor-pointer text-sm'>
                  Oylik
                  <ChevronDown className='w-4 h-4' />
                </span>
              </h2>
              <div className="py-5 sm:py-10 flex justify-center">
                <img src={Chart} alt="" className='max-w-full h-auto' />
              </div>
              <div className="bg-white rounded-2xl shadow-lg flex py-3 border border-gray-100">
                <div className="w-1/2 flex items-center flex-col">
                  <p className='flex gap-1 items-center m-auto'>
                    <span className='block w-2.5 h-2.5 bg-blue-700 rounded-full'></span>
                    <span className='text-xs sm:text-sm text-gray-400'>Sotilgan</span>
                  </p>
                  <h2 className='text-xl sm:text-2xl font-bold -mt-1'>63%</h2>
                </div>
                <div className="w-1/2 flex items-center flex-col border-l border-l-gray-100">
                  <p className='flex gap-1 items-center m-auto'>
                    <span className='block w-2.5 h-2.5 bg-green-400 rounded-full'></span>
                    <span className='text-xs sm:text-sm text-gray-400'>Yangi</span>
                  </p>
                  <h2 className='text-xl sm:text-2xl font-bold -mt-1'>25%</h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}
      </div>
    </>
  );
}
