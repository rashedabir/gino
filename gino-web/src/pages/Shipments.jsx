import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ListCheck,
  ListTodo,
  Menu,
  Plane,
  Search,
  Ship,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import fakeData from "../_fakedata/mock-data.json";
import { StatusBadge } from "../components/StatusBadge";

// Mock Data
const { MOCK_SHIPMENTS } = fakeData;

export default function Shipments() {
  console.log(MOCK_SHIPMENTS);
  // State
  const [activeTab, setActiveTab] = useState("Ocean");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedShipmentId, setSelectedShipmentId] = useState(null);
  const [expandedRowIds, setExpandedRowIds] = useState(new Set());
  // Removed selectedRowIds as we now use selectedShipmentId for single selection

  // Progress State - Initialize with steps for demo visibility
  const [progressSteps, setProgressSteps] = useState([]);

  // Fee State
  const [fees, setFees] = useState({
    icd: 0,
    csf: 0,
    gdt: 0,
    port: 0,
    delivery: 25.0,
  });

  // Derived Data
  const filteredShipments = useMemo(() => {
    return MOCK_SHIPMENTS.filter((shipment) => {
      const matchesTab = shipment.type === activeTab;
      const matchesSearch =
        shipment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shipment.owner.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const selectedShipment = useMemo(
    () => MOCK_SHIPMENTS.find((s) => s.id === selectedShipmentId) || null,
    [selectedShipmentId]
  );

  // Handlers
  const toggleRowExpansion = (id) => {
    const newExpanded = new Set(expandedRowIds);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRowIds(newExpanded);
  };

  const toggleRowSelection = (id) => {
    if (selectedShipmentId === id) {
      setSelectedShipmentId(null);
    } else {
      setSelectedShipmentId(id);
      // Reset fees when selecting a new shipment
      setFees((prev) => ({ ...prev, icd: 0, csf: 0, gdt: 0, port: 0 }));
    }
  };

  const handleRowClick = (id) => {
    if (selectedShipmentId !== id) {
      setSelectedShipmentId(id);
      setFees((prev) => ({ ...prev, icd: 0, csf: 0, gdt: 0, port: 0 }));
    }
  };

  const handleFeeChange = (field, value) => {
    const numValue = parseFloat(value) || 0;
    setFees((prev) => ({ ...prev, [field]: numValue }));
  };

  const handleFinalizeAll = () => {
    // Start simulation
    setProgressSteps(["Uploading files"]);

    setTimeout(() => {
      setProgressSteps((prev) => [...prev, "Processing files"]);
    }, 1500);

    setTimeout(() => {
      setProgressSteps((prev) => [...prev, "Finalizing entries (1 of 19)"]);
    }, 3000);

    setTimeout(() => {
      setProgressSteps((prev) => [...prev, "Done"]);
    }, 4500);
  };

  const totalXCD = useMemo(() => {
    return (fees.icd + fees.csf + fees.gdt + fees.port + fees.delivery).toFixed(
      2
    );
  }, [fees]);

  const totalUSD = (parseFloat(totalXCD) * 0.37).toFixed(2);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button className="p-0 m-0">
            <Menu className="w-5 h-5 text-black" />
          </button>
          <span className="text-[14px] font-medium text-[#727272] border-l border-[#E8E8E8] pl-4">
            Welcome, Jon!
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 px-2 py-1 bg-[#F4F4F4] rounded-full">
            <span className="bg-[#FF3952] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
              12
            </span>
            <span className="text-[12px] font-medium text-black ml-1">
              Notifications
            </span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto pb-24">
        {" "}
        {/* Added padding bottom for footer space */}
        {/* Header */}
        <div className="flex justify-between items-center p-6 flex-col sm:flex-row gap-4 sm:gap-0">
          <div className="flex items-center gap-3">
            <button className="p-2 border border-[#1B1B1B] rounded-full hover:bg-gray-50">
              <ChevronLeft className="w-4 h-4 text-[#1B1B1B]" />
            </button>
            <h1 className="text-[24px] font-semibold text-black">
              Anguilla shipments
            </h1>
          </div>

          <div className="flex gap-3">
            <button className="border border-[#000000] text-[#000000] bg-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2">
              <ListTodo className="w-4 h-4 text-[#000000] font-semibold" />
              Upload files
            </button>
            <button
              onClick={handleFinalizeAll}
              className="bg-[#004EF8] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              Finalize all entries
              <ChevronRight className="w-4 h-4 font-semibold" />
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex gap-3 p-6 border-y border-gray-200 py-3">
          {["Ocean", "Air"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                activeTab === tab
                  ? "bg-blue-50 text-blue-600"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {tab === "Ocean" && <Ship className="w-4 h-4" />}
              {tab === "Air" && <Plane className="w-4 h-4" />}
              {tab}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 py-6 px-8">
          <span className="font-medium text-[#1B1B1B] border-b border-gray-900 pb-0.5">
            Date period
          </span>
          <ChevronRight className="w-4 h-4 text-[#1B1B1B]" />
          <span className="text-[#1B1B1B]">Aug 25, 2025 - Aug 29, 2025</span>
        </div>
        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6 p-6 pt-0">
          {/* Table Section */}
          <div className="col-span-1 lg:col-span-9 bg-white rounded-xl shadow-sm border border-[#E8E8E8] overflow-hidden p-3">
            {/* Filters */}
            <div className="p-4 flex flex-col sm:flex-row justify-between items-center border-b border-[#E8E8E8] gap-4 sm:gap-0">
              <div className="flex gap-4">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-[#646464]" />
                  <input
                    className="bg-[#F4F4F4] border-none pl-9 pr-4 py-2 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="bg-[#F4F4F4] px-4 py-2 rounded-lg text-sm font-medium text-[#646464] hover:bg-gray-100 transition-colors flex items-center gap-2">
                  Assign to period
                  <ChevronDown className="w-3 h-3 text-[#646464]" />
                </button>
              </div>

              <button className="border border-[#1B1B1B] px-4 py-2 rounded-full text-sm font-medium text-[#1B1B1B] hover:bg-gray-50 transition-colors flex items-center gap-2">
                Finalize entry
                <Check className="w-4 h-4 text-[#1B1B1B]" />
              </button>
            </div>

            {/* Table Structure */}
            {/* Table Structure */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="px-6 py-3 w-10">
                      <div className="flex items-center"></div>
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-600">
                      <div className="flex items-center gap-1 text-[12px] text-[#2D3035]">
                        ID <ChevronDown className="w-3 h-3 text-[#2D3035]" />
                      </div>
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-600">
                      <div className="flex items-center gap-1 text-[12px] text-[#2D3035]">
                        Owner <ChevronDown className="w-3 h-3 text-[#2D3035]" />
                      </div>
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-600">
                      <div className="flex items-center gap-1 text-[12px] text-[#2D3035]">
                        Tot. Pkgs{" "}
                        <ChevronDown className="w-3 h-3 text-[#2D3035]" />
                      </div>
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-600">
                      <div className="flex items-center gap-1 text-[12px] text-[#2D3035]">
                        Tot. Cu. Ft{" "}
                        <ChevronDown className="w-3 h-3 text-[#2D3035]" />
                      </div>
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-600">
                      <div className="flex items-center gap-1 text-[12px] text-[#2D3035]">
                        Tot. Freight{" "}
                        <ChevronDown className="w-3 h-3 text-[#2D3035]" />
                      </div>
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-600">
                      <div className="flex items-center gap-1 text-[12px] text-[#2D3035]">
                        Inv. Total{" "}
                        <ChevronDown className="w-3 h-3 text-[#2D3035]" />
                      </div>
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-600">
                      <div className="flex items-center gap-1 text-[12px] text-[#2D3035]">
                        File <ChevronDown className="w-3 h-3 text-[#2D3035]" />
                      </div>
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-600">
                      <div className="flex items-center gap-1 text-[12px] text-[#2D3035]">
                        Status{" "}
                        <ChevronDown className="w-3 h-3 text-[#2D3035]" />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredShipments.map((shipment) => (
                    <React.Fragment key={shipment.id}>
                      <tr
                        className={`group transition-colors cursor-pointer border-t border-[#E8E8E8] ${
                          selectedShipmentId === shipment.id
                            ? "bg-white !border-t-0"
                            : "hover:bg-white"
                        }`}
                        onClick={() => handleRowClick(shipment.id)}
                      >
                        <td
                          className="px-6 py-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            checked={selectedShipmentId === shipment.id}
                            onChange={() => toggleRowSelection(shipment.id)}
                          />
                        </td>
                        <td className="px-6 py-4 font-medium text-[14px] text-black">
                          <div className="flex items-center gap-2 text-[14px]">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleRowExpansion(shipment.id);
                              }}
                              className="p-1 bg-[#f7f7f7] rounded-full text-gray-600 transition-colors"
                            >
                              {expandedRowIds.has(shipment.id) ? (
                                <ChevronUp className="w-5 h-5" />
                              ) : (
                                <ChevronDown className="w-5 h-5" />
                              )}
                            </button>
                            {shipment.id}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-black text-[14px] truncate max-w-[200px]">
                          {shipment.owner}
                        </td>
                        <td className="px-6 py-4 font-medium text-[14px] text-black">
                          {shipment.totalPkgs}
                        </td>
                        <td className="px-6 py-4 font-medium text-[14px] text-black">
                          {shipment.totalCuFt}
                        </td>
                        <td className="px-6 py-4 font-medium text-[14px] text-black">
                          ${shipment.totalFreight.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 font-medium text-[14px] text-black">
                          ${shipment.invTotal.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-black text-[12px] border-b border-gray-400 inline-block w-max cursor-pointer hover:text-gray-800 hover:border-gray-800">
                            VIEW
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={shipment.status} />
                        </td>
                      </tr>

                      {/* Expanded Details */}
                      {expandedRowIds.has(shipment.id) && (
                        <tr className="bg-white">
                          <td colSpan="9" className="px-6 pb-4 pt-0">
                            <div className="bg-[#F7F7F7] rounded-t-lg ml-8">
                              <div className="p-4">
                                <p className="font-bold text-[10px] text-[#646464] uppercase tracking-wider mb-1">
                                  Shipment Details
                                </p>
                                <p className="font-medium text-[16px] text-black">
                                  Solar Parts
                                </p>
                              </div>

                              <div className="bg-white p-4 border border-gray-200 rounded-lg">
                                <div className="grid grid-cols-4 text-[10px] font-bold text-[#2D3035] uppercase tracking-wider mb-2 pb-2">
                                  <div>ID</div>
                                  <div>Item</div>
                                  <div>Cu. Ft</div>
                                  <div>Freight</div>
                                </div>
                                <div className="divide-y divide-[#E8E8E8]">
                                  {shipment.details.map((detail) => (
                                    <div
                                      key={detail.id}
                                      className="grid grid-cols-4 text-sm py-2 text-black"
                                    >
                                      <div className="font-medium text-black">
                                        {detail.id}
                                      </div>
                                      <div className="font-medium text-black">
                                        {detail.item}
                                      </div>
                                      <div className="font-medium text-black">
                                        {detail.cuFt}
                                      </div>
                                      <div className="font-medium text-black">
                                        ${detail.freight.toFixed(2)}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination / Footer of Table */}
            <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center text-xs text-[#1B1B1B]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-4 bg-gray-200 rounded-full relative cursor-pointer transition-colors hover:bg-gray-300">
                  <div className="w-4 h-4 bg-white rounded-full shadow-sm absolute left-0 top-0 transform transition-transform"></div>
                </div>
                <span className="text-[12px] text-[#1B1B1B] font-medium">
                  DENSE
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[12px] text-[#1B1B1B] font-medium">
                  Rows per page: <span className="font-bold">5</span>{" "}
                  <ChevronDown className="w-3 h-3 inline ml-1" />
                </span>
                <span className="text-[12px] text-[#1B1B1B] font-medium">
                  1-5 of 24
                </span>
                <div className="flex gap-2">
                  <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-gray-800" />
                  <ChevronRight className="w-4 h-4 cursor-pointer hover:text-gray-800" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Fee Panel */}
          <div className="col-span-1 lg:col-span-3">
            {selectedShipment && (
              <div className="bg-[#F9F9F9] rounded-xl p-5 sticky top-24">
                <div className="mb-6">
                  <p className="text-[10px] text-[#727272] uppercase tracking-wider font-bold mb-1">
                    ENTRY FOR:
                  </p>
                  <p className="font-medium text-black text-[18px]">
                    {selectedShipment.owner}
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  {[
                    { label: "ICD FEE", key: "icd" },
                    { label: "CSF FEE", key: "csf" },
                    { label: "GDT FEE", key: "gdt" },
                    { label: "PORT FEES", key: "port" },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex justify-between items-center"
                    >
                      <label className="text-[14px] text-[#1B1B1B] font-medium uppercase tracking-wide">
                        {item.label}
                      </label>
                      <div className="relative w-32">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                          $
                        </span>
                        <input
                          type="number"
                          className="w-full border border-gray-200 rounded-lg pl-6 pr-3 py-2.5 text-sm text-right text-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
                          value={
                            fees[item.key] ? fees[item.key].toFixed(2) : ""
                          }
                          onChange={(e) =>
                            handleFeeChange(item.key, e.target.value)
                          }
                          placeholder="0.00"
                        />
                      </div>
                    </div>
                  ))}

                  <div className="flex justify-between items-center">
                    <label className="text-[14px] text-[#1B1B1B] font-medium uppercase tracking-wide">
                      DELIVERY & HANDLING
                    </label>
                    <div className="w-32">
                      <input
                        type="number"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-right font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
                        value={fees.delivery}
                        onChange={(e) =>
                          handleFeeChange("delivery", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <label className="text-[14px] text-[#1B1B1B] font-bold uppercase tracking-wide">
                      TOTAL (XCD)
                    </label>
                    <div className="w-32">
                      <input
                        readOnly
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-right text-gray-500 bg-gray-50/50"
                        value={totalXCD}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <label className="text-[14px] text-[#1B1B1B] font-bold uppercase tracking-wide">
                      TOTAL (USD)
                    </label>
                    <div className="w-32">
                      <input
                        readOnly
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-right text-gray-500 bg-gray-50/50"
                        value={totalUSD}
                      />
                    </div>
                  </div>
                </div>

                <button className="w-full bg-white border border-[#1B1B1B] text-[#1B1B1B] py-3 rounded-lg text-[16px] font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 shadow-sm">
                  Finalize Entry
                  <ListCheck className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Progress (Fixed Bottom Left) */}
      <div className="fixed bottom-6 left-6 flex flex-col gap-3 z-20">
        {progressSteps.map((step, index) => (
          <div
            key={index}
            className={`
             flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shadow-sm transition-all duration-500
             ${
               step === "Done"
                 ? "bg-blue-600 text-white"
                 : "bg-blue-50 text-blue-600"
             }
           `}
          >
            {step === "Done" ? (
              <Check className="w-4 h-4" />
            ) : (
              <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            )}
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}

// Subcomponents & Icons
