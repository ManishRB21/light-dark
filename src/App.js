import ThemeToggle from "./ThemeToggle";

function Card(){
    console.log("Card rendered");
    return (
        <div 
          style={{
            background: 'var(--card)',
            padding: '20px',
            borderRadius: '8px',
            marginTop: '20px'
          }}>
            <h2>Card Component</h2>
            <p>This is a sample card component to demonstrate theme toggling.</p>
        </div>
    );
}

export default function App() {
    console.log("App rendered");
    return (
        <div 
          style={{
            padding: '40px'
          }}>
            <h1>Light/Dark Theme Toggle</h1>
            <ThemeToggle />
            <Card />
        </div>
    );
}