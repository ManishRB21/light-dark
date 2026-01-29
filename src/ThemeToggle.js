import { setTheme } from "./theme";

export default function ThemeToggle() {
    console.log("ThemeToggle rendered");
    const toggleTheme = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    };

    return (
        <button onClick={toggleTheme}>
            Toggle Theme
        </button>
    );
}