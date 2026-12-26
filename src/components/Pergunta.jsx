import Button from "./Button";
import styles from "./Pergunta.module.css";
export default function Pergunta({ onNext, pergunta }) {
    return (
        <div className={styles.pergunta}>
            <h1>{pergunta.title}</h1>
            <textarea className={styles.text} placeholder="Digite sua resposta..."></textarea>
            <Button onClick={onNext}>Continuar</Button>
        </div>
    )
}
