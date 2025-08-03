import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Link } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      {/* Add navigation to currency exchange */}
      <div style={{ marginTop: "2rem" }}>
        <Link
          to="/exchange-currency"
          style={{
            display: "inline-block",
            padding: "0.5rem 1rem",
            backgroundColor: "#646cff",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "500",
          }}
        >
          Go to Currency Exchange
        </Link>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <Link
          to="/wallet"
          style={{
            display: "inline-block",
            padding: "0.5rem 1rem",
            backgroundColor: "#646cff",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "500",
          }}
        >
          Go to Wallet
        </Link>
      </div>
    </>
  );
}

export default App;
