import React from 'react'
import bgImage from '../../../assets/bg-home.jpg';
import { MenuBar } from '../../components/menubar/MenuBar';
import iconMore from '../../../assets/icons/iconMore.svg?react'; 
import iconCamera from '../../../assets/icons/iconCamera.svg?react';
import iconMicrophone from '../../../assets/icons/iconMicrophone.svg?react';
import iconArrowUp from '../../../assets/icons/iconArrowUp.svg?react';
import iconMenuHamburger from '../../../assets/icons/iconMenuHamburguer.svg?react';
import iconBasket from '../../../assets/icons/iconBasket.svg?react';
import styles from './HomePage.module.scss';

export const HomePage = () => {
  const IconMore = iconMore;
  const IconCamera = iconCamera;
  const IconMicrophone = iconMicrophone;
  const IconArrowUp = iconArrowUp;
  const IconMenuHamburger = iconMenuHamburger;
  const IconBasket = iconBasket;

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
                <button >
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
