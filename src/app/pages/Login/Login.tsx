import bgImage from '../../../assets/login-bg-image.jpg';
import { useNavigate } from "react-router";
import styles from "./Login.module.scss";

export const Login = () => {
  const navigate = useNavigate();

 return (
    <>
      <div className={styles.bgImage}>
        <img 
          src={bgImage} 
          alt="Logo do assistente de comida Inteligente" 
          className={styles.bgImage} 
        />
      </div>

      <section className={styles.containerLogin}>
        <div className={styles.titulo} >
          <p>Todas suas <br/><b>Comidas</b> favoritas</p>
          <p className='text-description'>Order your favorite menu with easy, on-demand I.A</p>
        </div>

        <div className={styles.buttonsContainer}>
          <button className='buttonPrimary'  onClick={() => navigate("/homePage")}>Cotinue</button>
          <button className='buttonSecondary' onClick={() => navigate("/homePage")}>Criar Conta</button>
        </div>
      </section>
    </>
  );
}