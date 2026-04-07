import { useState } from "react";

function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState(null);
  const [classificacao, setClassificacao] = useState("");

  const calcularIMC = () => {
    if (!peso || !altura) {
      alert("Preencha peso e altura");
      return;
    }

    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2);

    setResultado(imcFormatado);

    if (imc < 18.5) {
      setClassificacao("Magreza");
    } else if (imc >= 18.5 && imc < 24.9) {
      setClassificacao("Normal");
    } else if (imc >= 24.9 && imc < 30) {
      setClassificacao("Sobrepeso");
    } else {
      setClassificacao("Obesidade");
    }
  };

  return (
    <div style={styles.container}>
      <h1>Calculadora de IMC</h1>

      <input
        type="number"
        placeholder="Peso (kg)"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
        style={styles.input}
      />

      <input
        type="number"
        step="0.01"
        placeholder="Altura (m) - Ex: 1.75"
        value={altura}
        onChange={(e) => setAltura(e.target.value)}
        style={styles.input}
      />

      <button onClick={calcularIMC} style={styles.button}>
        Calcular IMC
      </button>

      {resultado && (
        <div style={styles.resultado}>
          <h2>IMC: {resultado}</h2>
          <h3>Classificação: {classificacao}</h3>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    gap: "12px",
    fontFamily: "Arial",
  },
  input: {
    padding: "10px",
    width: "220px",
    fontSize: "16px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
  resultado: {
    marginTop: "20px",
    textAlign: "center",
  },
};

export default App;