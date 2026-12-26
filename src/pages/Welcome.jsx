import styles from "./Welcome.module.css";
import Home from "../assets/home.png";
import Button from "../components/Button";
export default function Welcome({ onContinue }) {
  return (
    <div className={styles.welcome}>
      <h1>Bem vindo!</h1>
      <p>Responda algumas perguntas sobre você. É rápido. divertido e simples!</p>
      <img src={Home} alt="" />
      <Button onClick={onContinue}>Começar</Button>
    </div>
  );
}
