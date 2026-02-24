import React, { useState, useEffect } from "react";
import axios from "axios";
import { Search, Filter, Plus, ArrowUpDown, Loader2 } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Header } from "../components/Header";
import { ActionMenu } from "../components/ActionMenu";
import { Pagination } from "../components/Pagination";
import { cn } from "../utils/cn";

interface ManagementPageProps {
  title: string;
}

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export const ManagementPage: React.FC<ManagementPageProps> = ({ title }) => {
  const [data, setData] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );
        setData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredData = data.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.body.toLowerCase().includes(searchTerm.toLowerCase()),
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
              <h2 className="text-lg font-bold text-gray-900">{title}</h2>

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
              </div>
            </div>

            <div className="overflow-x-auto min-h-[400px]">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3">
                  <Loader2 className="animate-spin text-blue-600" size={32} />
                  <p className="text-sm text-gray-500">Loading data...</p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-blue-50/50 border-y border-gray-100">
                      <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider w-32">
                        S No.
                      </th>
                      <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <span>Title</span>
                          <ArrowUpDown size={12} className="text-gray-300" />
                        </div>
                      </th>
                      <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <span>Description</span>
                          <ArrowUpDown size={12} className="text-gray-300" />
                        </div>
                      </th>
                      <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider w-32">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.map((item, index) => (
                      <tr
                        key={item.id}
                        className={cn(
                          "border-b border-gray-50 transition-colors relative group",
                          hoveredRow === item.id
                            ? "bg-blue-50/30"
                            : "hover:bg-gray-50/50",
                        )}
                        onMouseEnter={() => setHoveredRow(item.id)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                        <td className="px-6 py-4 text-xs text-gray-600 w-32">
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                "opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2",
                                hoveredRow === item.id && "opacity-100",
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
                        <td className="px-6 py-4 text-xs text-gray-600 font-medium max-w-xs truncate">
                          {item.title}
                        </td>
                        <td className="px-6 py-4 text-xs text-gray-400 max-w-md truncate">
                          {item.body}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={cn(
                              "px-2.5 py-1 rounded-full text-[10px] font-bold border",
                              item.id % 2 === 0
                                ? "bg-blue-50 text-blue-600 border-blue-100"
                                : "bg-gray-50 text-gray-400 border-gray-100",
                            )}
                          >
                            • {item.id % 2 === 0 ? "Active" : "Inactive"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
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
