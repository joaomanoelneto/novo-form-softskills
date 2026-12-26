import ProgressBar from "./components/ProgressBar";
import styles from "./App.module.css";
import { useState } from "react";
import { perguntas } from "./data/perguntas";
import Welcome from "./pages/Welcome";
import Pergunta from "./components/Pergunta";

export default function App() {
  const [pagina, setPagina] = useState(0);
  const next = () => {
    if (pagina < perguntas.length) {
      setPagina(pagina + 1);
    } else {
        alert("Você completou todas as perguntas!");
    }
}
  return (
    <main className={styles.main}>
      {pagina === 0 ? (
        <Welcome onContinue={() => setPagina(1)} />
      ) : (
        <>
          <ProgressBar onBack={() => setPagina(pagina - 1)} progress={(pagina / perguntas.length) * 100} />
          <Pergunta onNext={next} pergunta={perguntas[pagina - 1]} />
        </>
      )}
    </main>
  );
}
