import React from 'react'
import { useNavigate } from "react-router";
import { MenuBar } from '../../components/menubar/MenuBar';
import styles from './HomePage.module.scss';

import bgImage from '../../../assets/bg-home.jpg';
import IconMore from '../../../assets/icons/iconMore.svg?react'; 
import IconCamera from '../../../assets/icons/iconCamera.svg?react';
import IconMicrophone from '../../../assets/icons/iconMicrophone.svg?react';
import IconArrowUp from '../../../assets/icons/iconArrowUp.svg?react';
import IconMenuHamburger from '../../../assets/icons/iconMenuHamburguer.svg?react';
import IconBasket from '../../../assets/icons/iconBasket.svg?react';

export const HomePage = () => {
  const navigate = useNavigate();


  const lista_sugestoes = [
    {
      name: 'Trigo'
    },
    {
      name: 'Limão'
    },
    {
      name: 'Peixe'
    },
    {
      name: 'Frango'
    },
    {
      name: 'Ovo'
    },
    {
      name: 'Batata'
    }
  ]

  const [SugestaoIngrenteSelecionado, setSugestaoIngredienteSelecionado] = React.useState<string[]>([]);

  const alterarIngredienteSelecionado = (ingrediente: string) => {
    setSugestaoIngredienteSelecionado((prevSelecionados) => {
      
      if(prevSelecionados.includes(ingrediente)) {
        return prevSelecionados.filter(item => item !== ingrediente);
      }
      
      return [...prevSelecionados, ingrediente];
    })
  }  

  return (
    <div className={styles.homePageContainer}>
      <div className={styles.bgImage} >
        <img src={bgImage} alt="" />
      </div>
      <header className={styles.headerMenu}>
        <IconMenuHamburger />
        <h2>Chefe Balu</h2>
      </header>

      <h2 className={`title-h2-color-white`}>O que você quer preparar hoje?</h2>

      <section className={styles.containerCards}>
        <div className='cotainer-style-card'>
          <p>Sugestão de Ingredientes <span className='number-selecteds'>{SugestaoIngrenteSelecionado.length}</span></p>
          <div className={styles.containerSugestoes}>
            {
              lista_sugestoes.map((item, index) => (
                <button key={index} className={`btn-ingredient ${SugestaoIngrenteSelecionado.includes(item.name) ? 'btn-ingredient-active' : ''}`} onClick={() => alterarIngredienteSelecionado(item.name)}> {item.name} </button> 
              ))
            }
          </div>
        </div>

        <div className={`cotainer-style-card ${styles.containerSelectIngredients}`}>
          <IconBasket className='icon'/>
          <p>Selecione seus ingredientes</p>
          <span className='number-selecteds'>0</span>
        </div>

        <div className={`cotainer-style-card ${styles.containerPrompt}`}>
          <input placeholder='Escreva suas ideias...'></input>
          <div className={styles.containerOptionsSelectPrompt}>
             <div><IconMore className='icon'/></div>
             <div>
                <IconCamera className='icon'/>
                <IconMicrophone className='icon'/>
                <button onClick={() => navigate("/generateRecipes")}>
                  <IconArrowUp className='icon'/>
                </button> 
             </div>
             
          </div>
        </div>
      </section>


      <MenuBar />
    </div>
  )
}
