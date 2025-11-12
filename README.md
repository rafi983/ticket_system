# CS — Ticket System

A modern, fully functional customer support ticket management system built with Next.js 16, React 19, and Tailwind CSS. This application provides a comprehensive solution for managing customer support tickets with real-time updates, filtering, and dynamic statistics.

[![Next.js](https://img.shields.io/badge/Next.js-16.0.0-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![Ticket System Demo](./public/placeholder.jpg)

## 🚀 Features

### Core Functionality
- **📊 Dynamic Dashboard** - Real-time statistics showing In-Progress and Resolved tickets
- **🎫 Complete CRUD Operations** - Create, Read, Update, and Delete tickets
- **🔍 Advanced Search** - Search tickets by title, description, assignee, or ID
- **🎯 Smart Filtering** - Filter tickets by status (Open, In-Progress, Resolved)
- **📝 Rich Ticket Details** - Comprehensive ticket information including priority, assignee, and dates
- **✏️ Inline Editing** - Quick edit and delete actions directly from ticket cards
- **🎨 Priority Management** - Visual priority indicators (High, Medium, Low)
- **📱 Responsive Design** - Fully responsive layout for all device sizes

### User Experience
- **🖱️ Click-to-Select** - Click any ticket to view detailed information
- **⚡ Quick Actions** - One-click status updates from the Task Status panel
- **🎭 Modal Forms** - Clean, transparent modal dialogs for adding/editing tickets
- **✨ Visual Feedback** - Selected tickets highlighted with blue border
- **📈 Live Statistics** - Automatic stat updates when ticket statuses change
- **🔄 Real-time Updates** - All changes reflect immediately across components

### Status Management
- **Open** - Newly created or reopened tickets
- **In-Progress** - Tickets currently being worked on
- **Resolved** - Completed tickets

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) with App Router
- **UI Library:** [React 19](https://reactjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Components:** Custom components with Radix UI primitives
- **Font:** Geist & Geist Mono from Next.js fonts
- **Analytics:** Vercel Analytics
- **Package Manager:** pnpm

## 📦 Installation

### Prerequisites
- Node.js 18.x or higher
- pnpm (recommended) or npm

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/rafi983/ticket_system.git
   cd ticket_system
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:3000
   ```

## 🏗️ Project Structure

```
ticket-system/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.jsx           # Root layout component
│   └── page.jsx             # Main page with state management
├── components/
│   ├── customer-tickets.jsx # Ticket list with CRUD operations
│   ├── footer.jsx           # Footer component
│   ├── header.jsx           # Navigation header
│   ├── stats-cards.jsx      # Dynamic statistics cards
│   ├── task-status.jsx      # Selected ticket details panel
│   ├── theme-provider.jsx   # Theme context provider
│   └── ui/                  # Reusable UI components
├── lib/
│   └── utils.ts             # Utility functions
├── public/                  # Static assets
└── package.json             # Project dependencies
```

## 🎯 Usage

### Adding a New Ticket
1. Click the **"+ Add Ticket"** button in the Customer Tickets section
2. Fill in the ticket details:
   - Title
   - Description
   - Priority (High/Medium/Low)
   - Assignee name
3. Click **"Add Ticket"** to create

### Editing a Ticket
1. Click the **✏️ (Edit)** icon on any ticket card
2. Modify the ticket information in the modal
3. Click **"Update Ticket"** to save changes

### Deleting a Ticket
1. Click the **🗑️ (Delete)** icon on any ticket card
2. Confirm the deletion in the dialog

### Changing Ticket Status
**Method 1:** Use the dropdown in the ticket card
- Click the status dropdown (Open/In-Progress/Resolved)
- Select the new status

**Method 2:** Use Quick Actions panel
1. Click on a ticket to select it
2. Use the action buttons in the Task Status panel:
   - "Mark as In-Progress"
   - "Mark as Resolved"
   - "Reopen Ticket"

### Searching and Filtering
- **Search Bar:** Type to search across titles, descriptions, assignees, and IDs
- **Status Filter:** Use the dropdown to filter by ticket status
- Combine search and filter for precise results

## 📊 Component Overview

### Main Page (`app/page.jsx`)
- Central state management for all tickets
- Handles CRUD operations
- Calculates and provides statistics
- Coordinates data flow between components

### Customer Tickets (`components/customer-tickets.jsx`)
- Displays tickets in a 2-column grid layout
- Search and filter functionality
- Add/Edit modals with form validation
- Inline status updates and delete actions

### Stats Cards (`components/stats-cards.jsx`)
- Shows In-Progress ticket count with percentage
- Shows Resolved ticket count with percentage
- Updates automatically when ticket statuses change

### Task Status (`components/task-status.jsx`)
- Displays selected ticket details
- Quick action buttons for status changes
- Summary of In-Progress and Resolved tickets
- Recently resolved tickets list

## 🎨 Customization

### Modifying Ticket Fields
Edit the ticket structure in `app/page.jsx`:
```javascript
const INITIAL_TICKETS = [
  {
    id: 1001,
    title: "Ticket Title",
    description: "Ticket Description",
    status: "Open",
    priority: "HIGH PRIORITY",
    assignee: "Name",
    date: "1/15/2024",
    priorityColor: "bg-red-50 text-red-700",
    // Add your custom fields here
  },
]
```

### Styling
The project uses Tailwind CSS. Modify styles in:
- `app/globals.css` - Global styles
- Component files - Component-specific styles
- `tailwind.config.js` - Tailwind configuration

### Adding New Status Types
1. Update the status options in `customer-tickets.jsx`
2. Add corresponding color functions in `getStatusColor()`
3. Update filter dropdown options

## 🔧 Build & Deployment

### Production Build
```bash
pnpm build
pnpm start
```

### Deploy to Vercel
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |

## 🌟 Key Features Breakdown

### Dynamic State Management
- All ticket data managed centrally in the main page component
- Real-time synchronization across all components
- No data loss when switching between views

### Responsive Design
- Mobile-first approach
- Grid layout adapts to screen size
- Touch-friendly interface elements

### User-Friendly Interface
- Intuitive ticket card design
- Clear visual hierarchy
- Consistent color coding for priorities and statuses
- Hover effects and transitions for better UX

## 🐛 Known Issues

None at the moment. Please report issues on the [GitHub Issues page](https://github.com/rafi983/ticket-system/issues).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Rafi**
- GitHub: [@rafi983](https://github.com/rafi983)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components inspired by [shadcn/ui](https://ui.shadcn.com/)
- Icons from emoji set
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

For support, please open an issue in the GitHub repository or contact through GitHub.

---

⭐ If you find this project helpful, please consider giving it a star on GitHub!

**Built with ❤️ by [Rafi](https://github.com/rafi983)**

