import { useEffect, useState } from "react";
import styles from "./App.module.css";
import perfil from "./assets/Yan Martins de Oliveira.jpeg";
import google from "./assets/google.svg";
import windows from "./assets/windows.svg";
import apple from "./assets/apple.svg";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

function App() {
  const [click, setClick] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  useEffect(() => {
    console.log("E-mail:", email);
    console.log("Senha:", senha);
  }, [click]);

  return (
    <>
      <Header />

      <div className={styles.container}>
        <h1>Entrar</h1>
        <p>
          Novo usuário do Linkedin? <a href="#">Cadastre-se agora</a>
        </p>

        <div className={styles.opcoesGoogle}>
          <div className={styles.blocoGoogle}>
            <div className={styles.icones}>
              <img
                className={styles.blocoGoogleImg}
                src={perfil}
                alt="Imagem de perfil"
              />
            </div>
            <div className={styles.blocoGoogleText}>
              <p>Continuar como Yan</p>
              <p className={styles.blocoGoogleEmail}>yanmartinsd3@gmail.com</p>
            </div>
          </div>
          <div className={styles.icones}>
            <img src={google} alt="Imagem do Google" />
          </div>
        </div>

        <div className={styles.opcoes}>
          <div className={styles.icones}>
            <img src={windows} alt="Imagem do Windows" />
          </div>
          <p>Entrar com a Microsoft</p>
        </div>

        <div className={styles.opcoes}>
          <div className={styles.icones}>
            <img src={apple} alt="Imagem da Apple" />
          </div>
          <p>Entrar com a Apple</p>
        </div>

        <p className={styles.termos}>
          Ao continuar, você aceita o <a href="#">Contrato do Usuário</a>, a{" "}
          <a href="#">Política de Privacidade</a> e a{" "}
          <a href="#">Política de Cookies</a> do LinkedIn.
        </p>

        <div className={styles.divisoria}>
          <div className={styles.barra}></div>
          <p>ou</p>
          <div className={styles.barra}></div>
        </div>

        <div className={styles.login}>
          <p>E-mail ou telefone</p>
          <input
            className={styles.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className={styles.login}>
          <p>Senha</p>
          <input
            className={styles.inputIcone}
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        <a href="#">Esqueceu a senha?</a>

        <div className={styles.checkbox}>
          <input
            className={styles.checkboxInput}
            type="checkbox"
            id="remember"
          />
          <label htmlFor="remember">Manter acesso</label>
        </div>

        <button
          type="button"
          className={styles.botao}
          onClick={() => setClick(true)}
        >
          Entrar
        </button>
      </div>

      <Footer />
    </>
  );
}

export default App;
