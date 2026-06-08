import styles from "./styles.module.css";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>Linkedin Corporation &copy; 2026</p>
      <ul className={styles.links}>
        <li className={styles.links}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            Contrato de Usuário
          </a>
        </li>
        <li className={styles.links}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            Política de Privacidade do Linkedin
          </a>
        </li>
        <li className={styles.links}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            Diretrizes da Comunidade
          </a>
        </li>
        <li className={styles.links}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            Política de Cookies
          </a>
        </li>
        <li className={styles.links}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            Política de Direitos Autorais
          </a>
        </li>
        <li className={styles.links}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            Enviar feedback
          </a>
        </li>
        <li className={styles.links}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            Idioma
          </a>
        </li>
      </ul>
    </footer>
  );
};
