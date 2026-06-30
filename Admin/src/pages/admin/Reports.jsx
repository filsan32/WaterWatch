import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, Clock, CheckCircle, XCircle, 
  AlertTriangle, Send, BarChart3 
} from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import ReportsTable from '../../components/admin/ReportsTable';
import ReportDetailsModal from '../../components/admin/ReportDetailsModal';
import BulkActions from '../../components/admin/BulkActions';

const AdminReports = () => {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [selectedReports, setSelectedReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedUrgency, setSelectedUrgency] = useState('all');
  const [selectedDateRange, setSelectedDateRange] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    critical: 0
  });

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' },
  ];

  const urgencyOptions = [
    { value: 'all', label: 'All Urgency' },
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' },
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
  ];

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    filterReports();
  }, [searchTerm, selectedStatus, selectedUrgency, selectedDateRange, reports]);

  const fetchReports = async () => {
  try {
    setLoading(true);
    const response = await axios.get('/api/admin/reports');
    
    // Most admin controllers return: { reports: [], stats: {} }
    const reportsArray = response.data?.reports || [];
    const backendStats = response.data?.stats;

    setReports(reportsArray);
    
    if (backendStats) {
      setStats({
        total: backendStats.total || 0,
        pending: backendStats.pending || 0,
        // Backend might use in_progress (snake_case)
        inProgress: backendStats.in_progress || backendStats.inProgress || 0, 
        resolved: backendStats.resolved || 0,
        critical: backendStats.critical || 0
      });
    }
  } catch (error) {
    console.error("Admin Fetch Error:", error);
    toast.error('Failed to load admin reports');
  } finally {
    setLoading(false);
  }
};

  const filterReports = () => {
    let filtered = [...reports];

    // FIX: Search logic for MongoDB fields
    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      filtered = filtered.filter(r => 
        r._id?.toLowerCase().includes(s) ||
        r.user?.name?.toLowerCase().includes(s) || 
        r.location?.address?.toLowerCase().includes(s) ||
        r.description?.toLowerCase().includes(s)
      );
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(r => r.status === selectedStatus);
    }

    if (selectedUrgency !== 'all') {
      filtered = filtered.filter(r => r.urgency === selectedUrgency);
    }

    // FIX: Date range logic (simple check)
    if (selectedDateRange !== 'all') {
      const now = new Date();
      filtered = filtered.filter(r => {
        const reportDate = new Date(r.createdAt);
        if (selectedDateRange === 'today') return reportDate.toDateString() === now.toDateString();
        if (selectedDateRange === '7d') return (now - reportDate) / (1000 * 60 * 60 * 24) <= 7;
        return true;
      });
    }

    setFilteredReports(filtered);
  };

  const handleStatusUpdate = async (reportId, newStatus) => {
    try {
      // FIX: Ensure API path is correct
      await axios.patch(`/api/admin/reports/${reportId}/status`, { status: newStatus });
      
      // FIX: Use _id for state sync
      setReports(prev => prev.map(report =>
        report._id === reportId ? { ...report, status: newStatus } : report
      ));
      
      toast.success('Status updated');
      fetchReports(); // Refresh stats
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const handleBulkAction = async (action) => {
    if (selectedReports.length === 0) return toast.error('Select reports first');
    try {
      await axios.post('/api/admin/reports/bulk-action', {
        reportIds: selectedReports,
        action
      });
      toast.success(`Bulk action successful`);
      setSelectedReports([]);
      fetchReports();
    } catch (error) {
      toast.error('Bulk action failed');
    }
  };

  const statCards = [
    { title: 'Total', value: stats.total, icon: <BarChart3 />, color: 'bg-blue-50' },
    { title: 'Pending', value: stats.pending, icon: <Clock />, color: 'bg-yellow-50' },
    { title: 'In Progress', value: stats.inProgress, icon: <AlertTriangle />, color: 'bg-indigo-50' },
    { title: 'Resolved', value: stats.resolved, icon: <CheckCircle />, color: 'bg-green-50' },
    { title: 'Critical', value: stats.critical, icon: <AlertTriangle />, color: 'bg-red-50' },
  ];

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Reports Management</h1>
          <p className="text-gray-500 text-sm">Review user-submitted water issues</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Send size={18} /> Send Update
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {statCards.map((card, i) => (
          <div key={i} className={`${card.color} p-4 rounded-xl border border-gray-100`}>
            <div className="flex justify-between text-gray-400 mb-2">{card.icon}</div>
            <p className="text-2xl font-bold">{card.value}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">{card.title}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search ID, User, or Location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="border rounded-lg p-2">
              {statusOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <select value={selectedUrgency} onChange={(e) => setSelectedUrgency(e.target.value)} className="border rounded-lg p-2">
              {urgencyOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <BulkActions 
          selectedCount={selectedReports.length} 
          onBulkAction={handleBulkAction} 
        />
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl shadow-sm">
        <ReportsTable
          reports={filteredReports}
          selectedReports={selectedReports}
          onSelectionChange={setSelectedReports}
          onStatusUpdate={handleStatusUpdate}
          onViewDetails={(r) => { setSelectedReport(r); setIsDetailsModalOpen(true); }}
          loading={loading}
        />
      </div>

      {isDetailsModalOpen && (
        <ReportDetailsModal
          isOpen={isDetailsModalOpen}
          report={selectedReport}
          onClose={() => setIsDetailsModalOpen(false)}
          onStatusUpdate={handleStatusUpdate}
        />
      )}
    </div>
  );
};

export default AdminReports;