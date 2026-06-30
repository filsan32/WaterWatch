"use client"

import { useState, useEffect } from "react"
import api from "../../utils/api"
import toast from "react-hot-toast"
import { FiMessageCircle, FiX, FiSearch, FiFilter, FiUser, FiClock, FiSend } from "react-icons/fi"

function AdminSupport() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [reply, setReply] = useState("")
  const [newStatus, setNewStatus] = useState("")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchTickets()
  }, [filter])

  const fetchTickets = async () => {
    try {
      const params = filter !== "all" ? { status: filter } : {}
      const response = await api.get("/admin/support", { params })
      setTickets(response.data)
    } catch (error) {
      // Mock data for demo
      setTickets([
        {
          _id: "1",
          ticketNumber: "TKT-001",
          subject: "Payment not reflecting",
          category: "billing",
          status: "open",
          user: { name: "John Doe", email: "john@example.com", accountNumber: "GW-2024-001" },
          messages: [{ content: "I paid my bill but it still shows as unpaid", sender: "user", createdAt: new Date() }],
          createdAt: new Date(),
        },
        {
          _id: "2",
          ticketNumber: "TKT-002",
          subject: "Cannot login to account",
          category: "technical",
          status: "in_progress",
          user: { name: "Jane Smith", email: "jane@example.com", accountNumber: "GW-2024-002" },
          messages: [
            { content: "I forgot my password and reset is not working", sender: "user", createdAt: new Date() },
          ],
          createdAt: new Date(Date.now() - 86400000),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleReply = async () => {
    if (!reply.trim() && !newStatus) {
      toast.error("Please add a reply or change status")
      return
    }

    setSubmitting(true)
    try {
      await api.post(`/admin/support/${selectedTicket._id}/reply`, {
        message: reply,
        status: newStatus || selectedTicket.status,
      })
      toast.success("Reply sent successfully")
      setReply("")
      setNewStatus("")
      setSelectedTicket(null)
      fetchTickets()
    } catch (error) {
      toast.error("Failed to send reply")
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      open: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      in_progress: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      resolved: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      closed: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400",
    }
    return styles[status] || styles.open
  }

  const getCategoryBadge = (category) => {
    const styles = {
      general: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
      billing: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      technical: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      complaint: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    }
    return styles[category] || styles.general
  }

  const filteredTickets = tickets.filter((ticket) => {
    const matchesFilter = filter === "all" || ticket.status === filter
    const matchesSearch =
      ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
      ticket.ticketNumber.toLowerCase().includes(search.toLowerCase()) ||
      ticket.user?.name?.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const stats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "open").length,
    inProgress: tickets.filter((t) => t.status === "in_progress").length,
    resolved: tickets.filter((t) => t.status === "resolved").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Support Tickets</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Manage customer support requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Tickets</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.total}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-blue-600 dark:text-blue-400">Open</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">{stats.open}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-amber-600 dark:text-amber-400">In Progress</p>
          <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">{stats.inProgress}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-green-600 dark:text-green-400">Resolved</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">{stats.resolved}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tickets..."
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <FiFilter className="w-5 h-5 text-slate-400" />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field">
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Tickets Table */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredTickets.length === 0 ? (
        <div className="card p-12 text-center">
          <FiMessageCircle className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400">No tickets found</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Ticket
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    User
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredTickets.map((ticket) => (
                  <tr
                    key={ticket._id}
                    onClick={() => {
                      setSelectedTicket(ticket)
                      setNewStatus(ticket.status)
                    }}
                    className="hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-4">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{ticket.subject}</p>
                        <p className="text-sm text-slate-500">#{ticket.ticketNumber}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                          <FiUser className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-900 dark:text-white">{ticket.user?.name}</p>
                          <p className="text-xs text-slate-500">{ticket.user?.accountNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getCategoryBadge(ticket.category)}`}
                      >
                        {ticket.category}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusBadge(ticket.status)}`}
                      >
                        {ticket.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-500 dark:text-slate-400">
                      {new Date(ticket.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{selectedTicket.subject}</h2>
                <p className="text-sm text-slate-500">#{selectedTicket.ticketNumber}</p>
              </div>
              <button
                onClick={() => {
                  setSelectedTicket(null)
                  setReply("")
                  setNewStatus("")
                }}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                <FiX className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* User Info */}
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">Customer</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                    <FiUser className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{selectedTicket.user?.name}</p>
                    <p className="text-sm text-slate-500">
                      {selectedTicket.user?.email} | {selectedTicket.user?.accountNumber}
                    </p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="space-y-4">
                {selectedTicket.messages?.map((msg, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl ${
                      msg.sender === "admin"
                        ? "bg-primary-50 dark:bg-primary-900/20 ml-8"
                        : "bg-slate-50 dark:bg-slate-700/50 mr-8"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-slate-900 dark:text-white">
                        {msg.sender === "admin" ? "Support Team" : selectedTicket.user?.name}
                      </span>
                      <span className="text-sm text-slate-500">
                        <FiClock className="w-3 h-3 inline mr-1" />
                        {new Date(msg.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">{msg.content}</p>
                  </div>
                ))}
              </div>

              {/* Update Status */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Update Status
                </label>
                <div className="flex gap-2">
                  {["open", "in_progress", "resolved", "closed"].map((status) => (
                    <button
                      key={status}
                      onClick={() => setNewStatus(status)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                        newStatus === status
                          ? status === "resolved"
                            ? "bg-green-500 text-white"
                            : status === "closed"
                              ? "bg-slate-500 text-white"
                              : status === "in_progress"
                                ? "bg-amber-500 text-white"
                                : "bg-blue-500 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {status.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reply */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Reply to Customer
                </label>
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  className="input-field min-h-[100px] resize-none"
                  placeholder="Type your response..."
                />
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-slate-200 dark:border-slate-700">
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSelectedTicket(null)
                    setReply("")
                    setNewStatus("")
                  }}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReply}
                  disabled={submitting}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <FiSend className="w-5 h-5" />
                      Send Reply
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminSupport
