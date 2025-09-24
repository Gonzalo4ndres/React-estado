import { useState } from "react";

function App() {
  // Definición del estado
  const [count, setCount] = useState(0);

  // Funciones de incremento y decremento
  const incrementCount = () => setCount(count + 1);
  const decrementCount = () => setCount(count - 1);

  return (
    <div style={styles.container}>
      <h1>Contador con React</h1>
      <p style={styles.counter}>{count}</p>

      <div style={styles.buttonGroup}>
        <button style={styles.button} onClick={incrementCount}>
          Incrementar
        </button>
        <button style={styles.button} onClick={decrementCount}>
          Decrementar
        </button>
      </div>
    </div>
  );
}

// Estilos simples en objeto JS
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#f0f0f0",
    fontFamily: "Arial, sans-serif",
  },
  counter: {
    fontSize: "2rem",
    fontWeight: "bold",
    margin: "20px 0",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem",
    cursor: "pointer",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    transition: "background 0.3s",
  },
};

export default App;
