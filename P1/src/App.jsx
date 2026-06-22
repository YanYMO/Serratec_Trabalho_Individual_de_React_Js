import { useEffect, useState } from "react";
import styles from "./App.module.css";
import perfil from "./assets/Yan Martins de Oliveira.jpeg";
import google from "./assets/google.svg";
import windows from "./assets/windows.svg";
import apple from "./assets/apple.svg";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import HomeContainer from "./components/ContainerHome";
import Icones from "./components/Icones";
import BlocoGoogle from "./components/BlocoGoogle";
import OpcoesGoogle from "./components/OpcoesGoogle";
import Opcoes from "./components/Opcoes";
import Divisoria from "./components/Divisoria";
import Input from "./components/Input";
import CheckBox from "./components/CheckBox";
import Termos from "./components/Termos";
import Barra from "./components/Barra";
import Login from "./components/Login";
import Button from "./components/Button";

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

      <HomeContainer>
        <h1>Entrar</h1>
        <p>
          Novo usuário do Linkedin? <a href="#">Cadastre-se agora</a>
        </p>

        <OpcoesGoogle>
          <BlocoGoogle>
            <Icones>
              <img
                className={styles.blocoGoogleImg}
                src={perfil}
                alt="Imagem de perfil"
              />
            </Icones>
            <div className={styles.blocoGoogleText}>
              <p>Continuar como Yan</p>
              <p className={styles.blocoGoogleEmail}>yanmartinsd3@gmail.com</p>
            </div>
          </BlocoGoogle>
          <Icones>
            <img src={google} alt="Imagem do Google" />
          </Icones>
        </OpcoesGoogle>

        <Opcoes>
          <Icones>
            <img src={windows} alt="Imagem do Windows" />
          </Icones>
          <p>Entrar com a Microsoft</p>
        </Opcoes>

        <Opcoes>
          <Icones>
            <img src={apple} alt="Imagem da Apple" />
          </Icones>
          <p>Entrar com a Apple</p>
        </Opcoes>

        <Termos>
          Ao continuar, você aceita o <a href="#">Contrato do Usuário</a>, a{" "}
          <a href="#">Política de Privacidade</a> e a{" "}
          <a href="#">Política de Cookies</a> do LinkedIn.
        </Termos>

        <Divisoria>
          <Barra />
          <p>ou</p>
          <Barra />
        </Divisoria>

        <Login>
          <p>E-mail ou telefone</p>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Login>

        <Login>
          <p>Senha</p>
          <Input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </Login>

        <a href="#">Esqueceu a senha?</a>

        <CheckBox>
          <Input
            type="checkbox"
            id="remember"
          />
          <label htmlFor="remember">Manter acesso</label>
        </CheckBox>

        <Button
          type="button"
          onClick={() => setClick(true)}
        >
          Entrar
        </Button>
      </HomeContainer>

      <Footer />
    </>
  );
}

export default App;
