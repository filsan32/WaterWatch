import React from "react";
import {
  Eye,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from "lucide-react";

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-700",
  in_progress: "bg-blue-100 text-blue-700",
  resolved: "bg-green-100 text-green-700",
  closed: "bg-gray-100 text-gray-700",
};

const urgencyIcons = {
  low: <CheckCircle size={16} className="text-green-500" />,
  medium: <Clock size={16} className="text-yellow-500" />,
  high: <AlertTriangle size={16} className="text-orange-500" />,
  critical: <XCircle size={16} className="text-red-500" />,
};

const ReportsTable = ({
  reports,
  selectedReports,
  onSelectionChange,
  onStatusUpdate,
  onViewDetails,
  loading,
}) => {
  const toggleSelect = (id) => {
    if (selectedReports.includes(id)) {
      onSelectionChange(selectedReports.filter((r) => r !== id));
    } else {
      onSelectionChange([...selectedReports, id]);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading reports...
      </div>
    );
  }

  if (!reports.length) {
    return (
      <div className="p-6 text-center text-gray-500">
        No reports found
      </div>
    );
  }

  return (
    <table className="w-full text-sm">
      <thead className="bg-gray-50">
        <tr>
          <th className="p-4">
            <input
              type="checkbox"
              checked={selectedReports.length === reports.length}
              onChange={(e) =>
                onSelectionChange(
                  e.target.checked ? reports.map((r) => r.id) : []
                )
              }
            />
          </th>
          <th className="p-4 text-left">Report ID</th>
          <th className="p-4 text-left">User</th>
          <th className="p-4 text-left">Water Point</th>
          <th className="p-4 text-left">Urgency</th>
          <th className="p-4 text-left">Status</th>
          <th className="p-4 text-left">Date</th>
          <th className="p-4 text-right">Actions</th>
        </tr>
      </thead>

      <tbody className="divide-y">
        {reports.map((report) => (
          <tr key={report.id} className="hover:bg-gray-50">
            <td className="p-4">
              <input
                type="checkbox"
                checked={selectedReports.includes(report.id)}
                onChange={() => toggleSelect(report.id)}
              />
            </td>

            <td className="p-4 font-medium">{report.id}</td>
            <td className="p-4">{report.userName || "—"}</td>
            <td className="p-4">{report.waterPointName || "—"}</td>

            <td className="p-4 flex items-center gap-2">
              {urgencyIcons[report.urgency]}
              <span className="capitalize">{report.urgency}</span>
            </td>

            <td className="p-4">
              <select
                value={report.status}
                onChange={(e) =>
                  onStatusUpdate(report.id, e.target.value)
                }
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  statusStyles[report.status]
                }`}
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </td>

            <td className="p-4">
              {new Date(report.createdAt).toLocaleDateString()}
            </td>

            <td className="p-4 text-right">
              <button
                onClick={() => onViewDetails(report)}
                className="inline-flex items-center gap-1 text-blue-600 hover:underline"
              >
                <Eye size={16} />
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ReportsTable;
