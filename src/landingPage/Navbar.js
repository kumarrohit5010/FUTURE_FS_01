import React from "react";
import { Link } from "react-router-dom";

const themes = [
  { value: "midnight", label: "Midnight" },
  { value: "ocean", label: "Ocean" },
  { value: "light", label: "Light" },
  { value: "sunset", label: "Sunset" },
];

const getSavedTheme = () => {
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  return themes.some((theme) => theme.value === savedTheme) ? savedTheme : "midnight";
};

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [theme, setTheme] = React.useState(getSavedTheme);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = React.useState(false);
  const themePickerRef = React.useRef(null);
  const themeButtonRef = React.useRef(null);
  const themeMenuRef = React.useRef(null);

  const closeMenu = () => setIsMenuOpen(false);
  const selectedTheme = themes.find((option) => option.value === theme);

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  React.useEffect(() => {
    if (!isThemeMenuOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!themePickerRef.current?.contains(event.target)) {
        setIsThemeMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isThemeMenuOpen]);

  React.useEffect(() => {
    if (isThemeMenuOpen) {
      themeMenuRef.current
        ?.querySelector(`[data-theme-option="${theme}"]`)
        ?.focus();
    }
  }, [isThemeMenuOpen, theme]);

  const handleThemeMenuKeyDown = (event) => {
    const options = Array.from(
      event.currentTarget.querySelectorAll('[role="menuitemradio"]')
    );
    const currentIndex = options.indexOf(document.activeElement);

    if (event.key === "Escape") {
      setIsThemeMenuOpen(false);
      themeButtonRef.current?.focus();
      return;
    }

    let nextIndex;
    if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % options.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + options.length) % options.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      options[nextIndex].focus();
    }
  };

  const selectTheme = (nextTheme) => {
    setTheme(nextTheme);
    setIsThemeMenuOpen(false);
    themeButtonRef.current?.focus();
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top borderbtm">
        <div className="container marginnav w-100 navbar-inner">
          <Link className="navbar-brand" to="/home">
            <h4>Portfolio</h4>
          </Link>
          <button
            type="button"
            className="navbar-toggle"
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
          >
            <span />
            <span />
            <span />
          </button>
          <div className={`navbar-collapse-wrapper ${isMenuOpen ? "is-open" : ""}`}>
            <ul className="navbar-nav ms-auto mb-0 p-0 navwt">
              <li className="nav-item navhover">
                <Link className="nav-link" aria-current="page" to="/home" onClick={closeMenu}>
                  Home
                </Link>
              </li>
              <li className="nav-item navhover">
                <Link className="nav-link" aria-current="page" to="/about" onClick={closeMenu}>
                  About
                </Link>
              </li>
              <li className="nav-item navhover">
                <Link className="nav-link" aria-current="page" to="/services" onClick={closeMenu}>
                  Services
                </Link>
              </li> 
              <li className="nav-item navhover">
                <Link className="nav-link" aria-current="page" to="/skills" onClick={closeMenu}>
                  Skills
                </Link>
              </li>
              <li className="nav-item navhover">
                <Link className="nav-link" aria-current="page" to="/qualification" onClick={closeMenu}>
                  Qualification
                </Link>
              </li> 
              <li className="nav-item navhover">
                <Link className="nav-link" aria-current="page" to="/project" onClick={closeMenu}>
                  Project
                </Link>
              </li> 
              <li className="nav-item navhover">
               <Link className="nav-link" aria-current="page" to="/contact" onClick={closeMenu}>
                  Contact
                </Link>
              </li>
              <li
                className="nav-item theme-picker-item"
                ref={themePickerRef}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsThemeMenuOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  className="theme-picker-trigger"
                  ref={themeButtonRef}
                  aria-label={`Choose theme. Current theme: ${selectedTheme.label}`}
                  aria-haspopup="menu"
                  aria-expanded={isThemeMenuOpen}
                  aria-controls={isThemeMenuOpen ? "theme-picker-menu" : undefined}
                  onClick={() => setIsThemeMenuOpen((isOpen) => !isOpen)}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                      event.preventDefault();
                      setIsThemeMenuOpen(true);
                    }
                  }}
                >
                  <span
                    className={`theme-picker-swatch theme-swatch--${theme}`}
                    aria-hidden="true"
                  />
                  <span className="theme-picker-label">Theme</span>
                  <span className="theme-picker-current">{selectedTheme.label}</span>
                  <span className="theme-picker-chevron" aria-hidden="true" />
                </button>
                {isThemeMenuOpen && (
                  <div
                    id="theme-picker-menu"
                    className="theme-picker-menu"
                    role="menu"
                    aria-label="Choose a color theme"
                    ref={themeMenuRef}
                    onKeyDown={handleThemeMenuKeyDown}
                  >
                    {themes.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        className="theme-picker-option"
                        role="menuitemradio"
                        aria-checked={theme === option.value}
                        data-theme-option={option.value}
                        onClick={() => selectTheme(option.value)}
                      >
                        <span
                          className={`theme-picker-swatch theme-swatch--${option.value}`}
                          aria-hidden="true"
                        />
                        <span>{option.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </li>
            </ul>
           
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
