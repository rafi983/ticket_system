"use client"

import { useState } from "react"
import Header from "@/components/header"
import StatsCards from "@/components/stats-cards"
import CustomerTickets from "@/components/customer-tickets"
import TaskStatus from "@/components/task-status"
import Footer from "@/components/footer"

const INITIAL_TICKETS = [
  {
    id: 1001,
    title: "Login Issues - Can't Access Account",
    description:
      "Customer is unable to log in to their account. They've tried resetting their password multiple times but still...",
    status: "Open",
    priority: "HIGH PRIORITY",
    assignee: "John Smith",
    date: "1/15/2024",
    priorityColor: "bg-red-50 text-red-700",
  },
  {
    id: 1002,
    title: "Payment Failed - Card Declined",
    description:
      "Customer attempted to pay using Visa ending 1234 but the payment keeps failing despite sufficient balance.",
    status: "Open",
    priority: "HIGH PRIORITY",
    assignee: "Sarah Johnson",
    date: "1/16/2024",
    priorityColor: "bg-red-50 text-red-700",
  },
  {
    id: 1003,
    title: "Unable to Download Invoice",
    description: "Customer cannot download their January invoice from the billing section. The download button is...",
    status: "In-Progress",
    priority: "MEDIUM PRIORITY",
    assignee: "Michael Brown",
    date: "1/17/2024",
    priorityColor: "bg-yellow-50 text-yellow-700",
  },
  {
    id: 1004,
    title: "Incorrect Billing Address",
    description:
      "Customer's billing address shows a different city. They updated it but it still displays the old one.",
    status: "Open",
    priority: "LOW PRIORITY",
    assignee: "Emily Davis",
    date: "1/18/2024",
    priorityColor: "bg-green-50 text-green-700",
  },
  {
    id: 1005,
    title: "App Crash on Launch",
    description: "Customer reports that the mobile app crashes immediately upon opening on Android 13.",
    status: "Open",
    priority: "HIGH PRIORITY",
    assignee: "David Wilson",
    date: "1/19/2024",
    priorityColor: "bg-red-50 text-red-700",
  },
  {
    id: 1006,
    title: "Refund Not Processed",
    description: "Customer requested a refund two weeks ago but has not received the amount yet.",
    status: "In-Progress",
    priority: "MEDIUM PRIORITY",
    assignee: "Sophia Taylor",
    date: "1/20/2024",
    priorityColor: "bg-yellow-50 text-yellow-700",
  },
  {
    id: 1007,
    title: "Two-Factor Authentication Issue",
    description: "Customer is not receiving 2FA codes on their registered phone number.",
    status: "Open",
    priority: "HIGH PRIORITY",
    assignee: "James Anderson",
    date: "1/21/2024",
    priorityColor: "bg-red-50 text-red-700",
  },
  {
    id: 1008,
    title: "Unable to Update Profile Picture",
    description: 'Customer tries to upload a new profile picture but gets "upload failed" error.',
    status: "Open",
    priority: "LOW PRIORITY",
    assignee: "Olivia Martinez",
    date: "1/22/2024",
    priorityColor: "bg-green-50 text-green-700",
  },
  {
    id: 1009,
    title: "Subscription Auto-Renewal",
    description: "Customer wants to enable auto-renewal for their subscription but the toggle is disabled.",
    status: "In-Progress",
    priority: "MEDIUM PRIORITY",
    assignee: "Liam Thomas",
    date: "1/17/2024",
    priorityColor: "bg-yellow-50 text-yellow-700",
  },
  {
    id: 1010,
    title: "Missing Order Confirmation Email",
    description: "Customer placed an order but didn't receive a confirmation email even though payment succeeded.",
    status: "Open",
    priority: "MEDIUM PRIORITY",
    assignee: "Isabella Garcia",
    date: "1/24/2024",
    priorityColor: "bg-yellow-50 text-yellow-700",
  },
]

export default function Home() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS)
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [filterStatus, setFilterStatus] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const updateTicketStatus = (ticketId, newStatus) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
      )
    )
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket((prev) => ({ ...prev, status: newStatus }))
    }
  }

  const deleteTicket = (ticketId) => {
    setTickets((prevTickets) => prevTickets.filter((ticket) => ticket.id !== ticketId))
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket(null)
    }
  }

  const addTicket = (newTicket) => {
    const ticket = {
      ...newTicket,
      id: Math.max(...tickets.map((t) => t.id)) + 1,
      date: new Date().toLocaleDateString("en-US"),
      status: "Open",
    }
    setTickets((prevTickets) => [ticket, ...prevTickets])
  }

  const updateTicket = (ticketId, updates) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, ...updates } : ticket
      )
    )
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket((prev) => ({ ...prev, ...updates }))
    }
  }

  const stats = {
    open: tickets.filter((t) => t.status === "Open").length,
    inProgress: tickets.filter((t) => t.status === "In-Progress").length,
    resolved: tickets.filter((t) => t.status === "Resolved").length,
    total: tickets.length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <StatsCards stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          <div className="lg:col-span-2">
            <CustomerTickets
              tickets={tickets}
              onSelectTicket={setSelectedTicket}
              selectedTicket={selectedTicket}
              onUpdateStatus={updateTicketStatus}
              onDeleteTicket={deleteTicket}
              onAddTicket={addTicket}
              onUpdateTicket={updateTicket}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>
          <div>
            <TaskStatus
              selectedTicket={selectedTicket}
              tickets={tickets}
              onUpdateStatus={updateTicketStatus}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
