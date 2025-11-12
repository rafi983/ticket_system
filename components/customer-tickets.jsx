"use client"

import { useState } from "react"

const getStatusColor = (status) => {
  if (status === "Open") return "bg-blue-50 text-blue-700"
  if (status === "In-Progress") return "bg-yellow-50 text-yellow-700"
  if (status === "Resolved") return "bg-green-50 text-green-700"
  return "bg-gray-50 text-gray-700"
}

const getPriorityColor = (priority) => {
  if (priority === "HIGH PRIORITY") return "bg-red-50 text-red-700"
  if (priority === "MEDIUM PRIORITY") return "bg-yellow-50 text-yellow-700"
  if (priority === "LOW PRIORITY") return "bg-green-50 text-green-700"
  return "bg-gray-50 text-gray-700"
}

export default function CustomerTickets({
  tickets,
  onSelectTicket,
  selectedTicket,
  onUpdateStatus,
  onDeleteTicket,
  onAddTicket,
  onUpdateTicket,
  filterStatus,
  setFilterStatus,
  searchQuery,
  setSearchQuery,
}) {
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingTicket, setEditingTicket] = useState(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "MEDIUM PRIORITY",
    assignee: "",
  })

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus = filterStatus === "All" || ticket.status === filterStatus
    const matchesSearch =
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toString().includes(searchQuery)
    return matchesStatus && matchesSearch
  })

  const handleAddSubmit = (e) => {
    e.preventDefault()
    const priorityColor = getPriorityColor(formData.priority)
    onAddTicket({ ...formData, priorityColor })
    setFormData({ title: "", description: "", priority: "MEDIUM PRIORITY", assignee: "" })
    setShowAddModal(false)
  }

  const handleEditSubmit = (e) => {
    e.preventDefault()
    const priorityColor = getPriorityColor(formData.priority)
    onUpdateTicket(editingTicket.id, { ...formData, priorityColor })
    setShowEditModal(false)
    setEditingTicket(null)
    setFormData({ title: "", description: "", priority: "MEDIUM PRIORITY", assignee: "" })
  }

  const openEditModal = (ticket, e) => {
    e.stopPropagation()
    setEditingTicket(ticket)
    setFormData({
      title: ticket.title,
      description: ticket.description,
      priority: ticket.priority,
      assignee: ticket.assignee,
    })
    setShowEditModal(true)
  }

  const handleStatusChange = (ticketId, newStatus, e) => {
    e.stopPropagation()
    onUpdateStatus(ticketId, newStatus)
  }

  const handleDelete = (ticketId, e) => {
    e.stopPropagation()
    if (confirm("Are you sure you want to delete this ticket?")) {
      onDeleteTicket(ticketId)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Customer Tickets</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
        >
          + Add Ticket
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search tickets..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Status</option>
          <option value="Open">Open</option>
          <option value="In-Progress">In-Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {/* Tickets Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredTickets.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-gray-500">
            No tickets found
          </div>
        ) : (
          filteredTickets.map((ticket) => (
            <div
              key={ticket.id}
              onClick={() => onSelectTicket(ticket)}
              className={`bg-white p-4 rounded-lg border-2 transition cursor-pointer ${
                selectedTicket?.id === ticket.id
                  ? "border-blue-500 shadow-lg"
                  : "border-gray-200 hover:border-gray-300 hover:shadow-md"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 text-sm flex-1">{ticket.title}</h3>
                <div className="flex gap-1 ml-2">
                  <button
                    onClick={(e) => openEditModal(ticket, e)}
                    className="text-blue-600 hover:text-blue-800 text-xs px-2 py-1"
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={(e) => handleDelete(ticket.id, e)}
                    className="text-red-600 hover:text-red-800 text-xs px-2 py-1"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <p className="text-xs text-gray-600 mb-3 line-clamp-2">{ticket.description}</p>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-500">#{ticket.id}</span>
                    <span className={`font-bold px-1.5 py-0.5 rounded ${ticket.priorityColor}`}>
                      {ticket.priority}
                    </span>
                  </div>
                  <select
                    value={ticket.status}
                    onChange={(e) => handleStatusChange(ticket.id, e.target.value, e)}
                    onClick={(e) => e.stopPropagation()}
                    className={`font-semibold px-2 py-1 rounded text-xs cursor-pointer ${getStatusColor(
                      ticket.status
                    )}`}
                  >
                    <option value="Open">Open</option>
                    <option value="In-Progress">In-Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{ticket.assignee}</span>
                  <span>📅 {ticket.date}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Add New Ticket</h3>
            <form onSubmit={handleAddSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="HIGH PRIORITY">High Priority</option>
                    <option value="MEDIUM PRIORITY">Medium Priority</option>
                    <option value="LOW PRIORITY">Low Priority</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Assignee</label>
                  <input
                    type="text"
                    required
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false)
                    setFormData({ title: "", description: "", priority: "MEDIUM PRIORITY", assignee: "" })
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Edit Ticket</h3>
            <form onSubmit={handleEditSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="HIGH PRIORITY">High Priority</option>
                    <option value="MEDIUM PRIORITY">Medium Priority</option>
                    <option value="LOW PRIORITY">Low Priority</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Assignee</label>
                  <input
                    type="text"
                    required
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false)
                    setEditingTicket(null)
                    setFormData({ title: "", description: "", priority: "MEDIUM PRIORITY", assignee: "" })
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Update Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
