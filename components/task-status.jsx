export default function TaskStatus({ selectedTicket, tickets, onUpdateStatus }) {
  const resolvedTickets = tickets.filter((t) => t.status === "Resolved")
  const inProgressTickets = tickets.filter((t) => t.status === "In-Progress")

  const handleQuickAction = (status) => {
    if (selectedTicket) {
      onUpdateStatus(selectedTicket.id, status)
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Task Status</h2>

      {!selectedTicket ? (
        <div className="text-center py-8">
          <p className="text-sm text-gray-500 mb-2">No ticket selected</p>
          <p className="text-xs text-gray-400">Click on a ticket to view details</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm font-semibold text-gray-900">{selectedTicket.title}</p>
              <span className="text-xs font-bold text-blue-600">#{selectedTicket.id}</span>
            </div>
            <p className="text-xs text-gray-600 mb-3">{selectedTicket.description}</p>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className={`px-2 py-1 rounded font-semibold ${selectedTicket.priorityColor}`}>
                {selectedTicket.priority}
              </span>
              <span className={`px-2 py-1 rounded font-semibold ${
                selectedTicket.status === "Open" ? "bg-blue-100 text-blue-700" :
                selectedTicket.status === "In-Progress" ? "bg-yellow-100 text-yellow-700" :
                "bg-green-100 text-green-700"
              }`}>
                {selectedTicket.status}
              </span>
            </div>

            <div className="mt-3 pt-3 border-t border-blue-200">
              <p className="text-xs text-gray-600">
                <span className="font-semibold">Assigned to:</span> {selectedTicket.assignee}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                <span className="font-semibold">Date:</span> {selectedTicket.date}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-2">Quick Actions</p>
            <div className="flex flex-col gap-2">
              {selectedTicket.status !== "In-Progress" && (
                <button
                  onClick={() => handleQuickAction("In-Progress")}
                  className="w-full px-3 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-sm font-medium transition"
                >
                  Mark as In-Progress
                </button>
              )}
              {selectedTicket.status !== "Resolved" && (
                <button
                  onClick={() => handleQuickAction("Resolved")}
                  className="w-full px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition"
                >
                  Mark as Resolved
                </button>
              )}
              {selectedTicket.status !== "Open" && (
                <button
                  onClick={() => handleQuickAction("Open")}
                  className="w-full px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition"
                >
                  Reopen Ticket
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Summary Section */}
      <div className="border-t border-gray-200 pt-4 mt-6">
        <h3 className="font-semibold text-gray-900 mb-3 text-sm">Summary</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
            <span className="text-xs font-medium text-gray-700">In-Progress</span>
            <span className="text-sm font-bold text-yellow-700">{inProgressTickets.length}</span>
          </div>

          <div className="flex items-center justify-between p-2 bg-green-50 rounded">
            <span className="text-xs font-medium text-gray-700">Resolved</span>
            <span className="text-sm font-bold text-green-700">{resolvedTickets.length}</span>
          </div>
        </div>

        {resolvedTickets.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-gray-700 mb-2">Recently Resolved:</p>
            <div className="space-y-1">
              {resolvedTickets.slice(0, 3).map((ticket) => (
                <div key={ticket.id} className="text-xs text-gray-600 flex items-start">
                  <span className="text-green-500 mr-1">✓</span>
                  <span className="line-clamp-1">#{ticket.id} - {ticket.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
