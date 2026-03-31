import { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    const isDarkMode =
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    setIsDark(isDarkMode);

    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {
      localStorage.theme = "dark";
    } else {
      localStorage.theme = "light";
    }
  };

  return (
    <header className="py-7 fixed shadow-md w-full z-50 bg-white dark:bg-gray-900">
      <div className="container">
        {/* <!-- wrapper --> */}
        <div className="flex justify-between items-center">
          {/* <!-- logo --> */}
          <div className="flex items-center gap-2">
            <img
              className="size-8"
              src="/src/assets/apple-touch-icon.webp"
              alt="logo"
            />
            <span className="text-xl font-bold">MyApp</span>
          </div>
          {/* <!-- nav --> */}
          <nav className="headerNav">
            <ul className={isOpen ? "open" : ""}>
              <li>
                <a href="#home" onClick={handleNavClick}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={handleNavClick}>
                  About
                </a>
              </li>
              <li>
                <a href="#services" onClick={handleNavClick}>
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" onClick={handleNavClick}>
                  Contact
                </a>
              </li>
              <li>
                <button onClick={toggleTheme}>{isDark ? "☀️" : "🌙"}</button>
              </li>
            </ul>
          </nav>
          {/* <!-- toggle menu --> */}
          <div
            className={`toggleMenu ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
          {/* <!-- transparent backdrop --> */}
          {isOpen && (
            <div
              className="transparent open md:hidden"
              onClick={() => setIsOpen(false)}
            ></div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
