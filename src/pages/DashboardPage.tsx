import React, { useState } from "react";
import { Search, Filter, Plus, ArrowUpDown } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Header } from "../components/Header";
import { ActionMenu } from "../components/ActionMenu";
import { Pagination } from "../components/Pagination";
import { schoolData } from "../data/mockData";
import { cn } from "../utils/cn";

export const DashboardPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredData = schoolData.filter(
    (school) =>
      school.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.instituteName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="p-4 md:p-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 md:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-gray-900">
                School Management
              </h2>

              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={16}
                  />
                  <input
                    type="text"
                    placeholder="Search"
                    className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <button className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter size={16} className="text-blue-500" />
                  <span>Filter</span>
                </button>

                <button className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus size={16} />
                  <span>Add</span>
                </button>

                <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg transition-colors">
                  <MoreVerticalIcon />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-blue-50/50 border-y border-gray-100 whitespace-nowrap">
                    <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider w-32 whitespace-nowrap">
                      S No.
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span>Institute Name</span>
                        <ArrowUpDown size={12} className="text-gray-300" />
                      </div>
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span>Domain</span>
                        <ArrowUpDown size={12} className="text-gray-300" />
                      </div>
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span>School Name</span>
                        <ArrowUpDown size={12} className="text-gray-300" />
                      </div>
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span>School Sub Domain</span>
                        <ArrowUpDown size={12} className="text-gray-300" />
                      </div>
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((school, index) => (
                    <tr
                      key={school.id}
                      className={cn(
                        "border-b border-gray-50 transition-colors relative group whitespace-nowrap",
                        hoveredRow === school.id
                          ? "bg-blue-50/30"
                          : "hover:bg-gray-50/50",
                      )}
                      onMouseEnter={() => setHoveredRow(school.id)}
                      onMouseLeave={() => setHoveredRow(null)}
                    >
                      <td className="px-6 py-4 text-xs text-gray-600 w-32 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              "opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 whitespace-nowrap",
                              hoveredRow === school.id && "opacity-100",
                            )}
                          >
                            <ActionMenu />
                            <input
                              type="checkbox"
                              className="w-4 h-4 rounded border-gray-300 text-blue-600"
                            />
                          </div>
                          <span>{startIndex + index + 1}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-600 whitespace-nowrap">
                        {school.instituteName}
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-400 whitespace-nowrap">
                        {school.domain}
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-600 whitespace-nowrap">
                        {school.schoolName}
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-400 whitespace-nowrap">
                        {school.schoolSubDomain}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full text-[10px] font-bold border",
                            school.status === "Active"
                              ? "bg-blue-50 text-blue-600 border-blue-100"
                              : "bg-gray-50 text-gray-400 border-gray-100",
                          )}
                        >
                          • {school.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 md:p-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center xl:text-left">
                Showing {startIndex + 1} to{" "}
                {Math.min(startIndex + itemsPerPage, filteredData.length)} of{" "}
                {filteredData.length} entries
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6">
                <div className="flex items-center gap-2">
                  <select
                    className="text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                  >
                    <option value={10}>10 Record Per Page</option>
                    <option value={20}>20 Record Per Page</option>
                    <option value={50}>50 Record Per Page</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>Page</span>
                  <select
                    className="border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    value={currentPage}
                    onChange={(e) => setCurrentPage(Number(e.target.value))}
                  >
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <option key={page} value={page}>
                          {page}
                        </option>
                      ),
                    )}
                  </select>
                  <span>of {totalPages}</span>
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const MoreVerticalIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="5" r="1" />
    <circle cx="12" cy="19" r="1" />
  </svg>
);
