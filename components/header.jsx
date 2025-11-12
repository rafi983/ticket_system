export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">CS — Ticket System</h1>

        <nav className="flex items-center gap-8">
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Home
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            FAQ
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Changelog
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Blog
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Download
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
