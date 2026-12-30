// Import libraries
import { useLayoutEffect, useState } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "./ui/button";

const getInitialTheme = () =>
    localStorage.getItem("theme") ??
    (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");

export default function ThemeToggle() {
    const [theme, setTheme] = useState(getInitialTheme);
    const isDark = theme === "dark";

    useLayoutEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    const toggleTheme = () => {
        const next = isDark ? "light" : "dark";
        localStorage.setItem("theme", next);
        setTheme(next);
    };

    return (
        <Button
            variant="outline"
            size="icon"
            className="cursor-pointer"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        >
            {isDark ? <SunIcon /> : <MoonIcon />}
        </Button>
    );
}
