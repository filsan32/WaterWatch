import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Filter,
  MapPin,
  Edit,
  Trash2,
  Eye,
  Download,
  MoreVertical,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import axios from "axios";
import { toast } from "react-hot-toast";
import WaterPointTable from "../../components/admin/WaterPointTable";
import WaterPointModal from "../../components/admin/WaterPointModal";
import ConfirmationModal from "../../components/ui/ConfirmationModal";

const AdminWaterPoints = () => {
  const [waterPoints, setWaterPoints] = useState([]);
  const [filteredPoints, setFilteredPoints] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [pointToDelete, setPointToDelete] = useState(null);
  const [loading, setLoading] = useState(true);

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "available", label: "Available", color: "bg-green-500" },
    { value: "low", label: "Low Supply", color: "bg-yellow-500" },
    { value: "contaminated", label: "Contaminated", color: "bg-red-500" },
    { value: "maintenance", label: "Maintenance", color: "bg-blue-500" },
    { value: "dry", label: "Dry", color: "bg-gray-500" },
  ];

  useEffect(() => {
    fetchWaterPoints();
  }, []);

  useEffect(() => {
    filterPoints();
  }, [searchTerm, selectedStatus, waterPoints]);

  // ✅ SAFE API FETCH
  const fetchWaterPoints = async () => {
    try {
      setLoading(true);
      // Change this line in AdminWaterPoints.jsx:
const res = await api.get("/water-points"); // Points to the same GET route as users

      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
        ? res.data.data
        : Array.isArray(res.data?.waterPoints)
        ? res.data.waterPoints
        : [];

      setWaterPoints(data);
      setFilteredPoints(data);
    } catch (err) {
      toast.error("Failed to fetch water points");
      setWaterPoints([]);
      setFilteredPoints([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ SAFE FILTERING
  const filterPoints = () => {
    if (!Array.isArray(waterPoints)) {
      setFilteredPoints([]);
      return;
    }

    let filtered = [...waterPoints];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter((point) =>
        [point?.name, point?.location, point?.id]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(term))
      );
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter((p) => p?.status === selectedStatus);
    }

    setFilteredPoints(filtered);
  };

  const handleEdit = (point) => {
    setSelectedPoint(point);
    setIsModalOpen(true);
  };

  const handleDelete = async () => {
    if (!pointToDelete?.id) return;

    try {
      await axios.delete(`/api/admin/water-points/${pointToDelete.id}`);
      setWaterPoints((prev) =>
        Array.isArray(prev) ? prev.filter((p) => p.id !== pointToDelete.id) : []
      );
      toast.success("Water point deleted successfully");
    } catch {
      toast.error("Failed to delete water point");
    } finally {
      setIsDeleteModalOpen(false);
      setPointToDelete(null);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "available":
        return <CheckCircle className="text-green-500" size={16} />;
      case "contaminated":
        return <XCircle className="text-red-500" size={16} />;
      case "low":
        return <AlertTriangle className="text-yellow-500" size={16} />;
      default:
        return <AlertTriangle className="text-gray-500" size={16} />;
    }
  };

  const columns = [
    {
  key: "name",
  header: "Name",
  render: (p) => (
    <div className="flex flex-col">
      <p className="font-medium">{p?.name || "—"}</p>
      {/* Ensure you use .locationName or a specific string property here */}
      <p className="text-sm text-gray-500">{p?.locationName || "No address"}</p>
    </div>
  ),
},
    {
      key: "status",
      header: "Status",
      render: (p) => (
        <div className="flex items-center space-x-2">
          {getStatusIcon(p?.status)}
          <span className="px-2 py-1 rounded-full text-xs bg-gray-100">
            {p?.status || "unknown"}
          </span>
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (p) => (
        <div className="flex gap-2">
          <button onClick={() => handleEdit(p)}>
            <Edit size={18} />
          </button>
          <button onClick={() => setPointToDelete(p) || setIsDeleteModalOpen(true)}>
            <Trash2 size={18} className="text-red-500" />
          </button>
        </div>
      ),
    },
  ];

  const safeWaterPoints = Array.isArray(waterPoints) ? waterPoints : [];

  return (
    <div className="space-y-6">
      <WaterPointTable
        columns={columns}
        data={filteredPoints}
        loading={loading}
      />

      <WaterPointModal
        isOpen={isModalOpen}
        point={selectedPoint}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchWaterPoints}
      />

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Water Point"
        message={`Delete "${pointToDelete?.name}" permanently?`}
        confirmColor="red"
      />

      <div className="text-sm text-gray-500">
        Showing {filteredPoints.length} of {safeWaterPoints.length} water points
      </div>
    </div>
  );
};

export default AdminWaterPoints;
