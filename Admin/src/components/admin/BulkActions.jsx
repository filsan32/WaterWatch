import React from "react";
import { Download, CheckCircle, XCircle } from "lucide-react";

const BulkActions = ({
  selectedCount = 0,
  totalCount = 0,
  onBulkAction,
  onExport,
}) => {
  if (totalCount === 0) return null;

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 bg-gray-50 rounded-lg border">
      {/* Left info */}
      <p className="text-sm text-gray-700">
        {selectedCount > 0 ? (
          <>
            <span className="font-semibold">{selectedCount}</span> selected
          </>
        ) : (
          <>
            <span className="font-semibold">{totalCount}</span> reports
          </>
        )}
      </p>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <button
          disabled={selectedCount === 0}
          onClick={() => onBulkAction("resolve")}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-green-600 text-white rounded-lg disabled:opacity-50"
        >
          <CheckCircle size={16} />
          Resolve
        </button>

        <button
          disabled={selectedCount === 0}
          onClick={() => onBulkAction("close")}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-600 text-white rounded-lg disabled:opacity-50"
        >
          <XCircle size={16} />
          Close
        </button>

        <button
          onClick={() => onExport("CSV")}
          className="flex items-center gap-2 px-4 py-2 text-sm border rounded-lg hover:bg-gray-100"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>
    </div>
  );
};

export default BulkActions;
