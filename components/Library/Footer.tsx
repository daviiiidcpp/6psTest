export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-br from-slate-50 to-slate-100 py-6 mt-12 border-t border-slate-200">
      {/* How it Works Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">
          Kako deluje
        </h2>
        <div className="mt-12">
          <img
            src="/footer.png"
            alt="Footer"
            className="w-full h-[600px] mx-auto no-stretch object-cover"
          />
        </div>
      </div>

      {/* Footer Links Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-4 border-b border-slate-300">
          {/* Company Info */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="text-lg font-bold text-slate-900">6PS</h3>
            <p className="text-sm text-slate-600 max-w-xs">
              Platforma za upravljanje in deljenje 3D modelov.
            </p>
          </div>

          {/* Empty spacer for better distribution */}
          <div className="hidden md:block"></div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
              Pravno
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
                >
                  Pogoji storitve
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
                >
                  Politika zasebnosti
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
              Podpora
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
                >
                  Pomoč
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
                >
                  Kontakt
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-3 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} 6PS. Vse pravice pridržane.
          </p>
          <div className="flex items-center mt-2 md:mt-0">
            <a
              href="https://www.linkedin.com/company/6pssi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
