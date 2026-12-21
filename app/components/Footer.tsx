export const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 px-6 py-6">
      <nav className="flex items-center justify-between max-w-screen-2xl mx-auto">
        2026, All rights reserved
        <button
          type="button"
          // onClick={toggleTheme}
          className="relative w-16 h-8 rounded-full hover:opacity-80 transition-opacity"
          // style={{ backgroundColor: isDark ? "hsl(0 0% 15%)" : "hsl(0 0% 90%)" }}
          aria-label="Download Resume"
        >
          Resume
        </button>
      </nav>
      
    </footer>
  )   
}