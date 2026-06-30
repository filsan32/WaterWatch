import React from "react";
import { X } from "lucide-react";

const ReportDetailsModal = ({
  isOpen,
  onClose,
  report,
  onStatusUpdate,
}) => {
  if (!isOpen || !report) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold mb-4">
          Report Details
        </h2>

        <div className="space-y-3 text-sm">
          <p><strong>ID:</strong> {report.id}</p>
          <p><strong>User:</strong> {report.userName || "—"}</p>
          <p><strong>Water Point:</strong> {report.waterPointName || "—"}</p>
          <p><strong>Urgency:</strong> {report.urgency}</p>
          <p><strong>Description:</strong></p>
          <p className="bg-gray-50 p-3 rounded">
            {report.description || "No description"}
          </p>

          <div>
            <label className="block text-sm font-medium mb-1">
              Status
            </label>
            <select
              value={report.status}
              onChange={(e) =>
                onStatusUpdate(report.id, e.target.value)
              }
              className="w-full px-4 py-2 border rounded-lg"
            >
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailsModal;
