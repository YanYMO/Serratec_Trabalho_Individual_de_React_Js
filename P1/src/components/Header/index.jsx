import styles from "./styles.module.css";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <img src="src\assets\logo.svg" alt="Logo" className={styles.logo} />
      </div>
    </header>
  );
};
