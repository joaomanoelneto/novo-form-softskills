import styles from "./ProgressBar.module.css";
export default function ProgressBar({ onBack, progress = 0 }) {
  return (
    <section className={styles.section}>
      <div className={styles.back} onClick={onBack}>
        <i className="bx bx-left-arrow"></i>
      </div>
      <div className={styles.progress}>
        <div className={styles.bar} style={{ width: `${progress}%` }}></div>
      </div>
    </section>
  );
}
