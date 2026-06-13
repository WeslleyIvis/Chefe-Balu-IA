import React from 'react'
import { useNavigate } from 'react-router';
import styles from './CardRecipes.module.scss';

import IconHeart from '../../../assets/icons/iconHeart.svg?react';
import IconClock from '../../../assets/icons/iconClock.svg?react';
import IconChapeu from '../../../assets/icons/iconChapeu.svg?react';

export interface CardRecipesProps {
  title: string;
  description: string;
  time: string;
  difficulty: string;
  price: string;
  img: string;
  ingredients?: string[];
  preparation?: string[];
}

const CardRecipes: React.FC<CardRecipesProps> = ({ title, description, time, difficulty, price, img, ingredients, preparation }) => {

  const navigate = useNavigate();

  const handlerPrepareRecipe = () => {
    navigate("/generateRecipes/preparo", { state: { title, description, time, difficulty, price, img, ingredients: ingredients || [], preparation: preparation || [] } });
  }

  return (
    <div>
        <div className={`${styles.containerCardRecipe}`}>
          <img src={img}/>
          <div className={styles.cardRecipeInfos}>
            <div className={`${styles.cardTextInfos}`}>
              <h1 className="title-h3-color-gray">{title}</h1>
              <p className="text-p-description-low">{description}</p>
            </div>

            <div className={`${styles.cardRecipeValues} `}>
              <div className={`${styles.flexGap10}`}>
                <IconClock className='icon'/>
                <p className="text-p-description-low">{time}</p>
              </div>
              <div className={`${styles.flexGap10}`}>
                <IconChapeu className='icon'/>
                <p className="text-p-description-low">{difficulty}</p>
              </div>
              <div className={`${styles.flexGap10}`}>
                <IconHeart className='icon'/>
              </div>
            </div>

            <hr></hr>
            
            <div className={`${styles.cardRecipeActions}`}>
              <h3 className="title-h3-color-gray">{price}</h3>
              <button className='buttonTertiary' onClick={handlerPrepareRecipe}>
                Preparar
              </button>
            </div>

          </div>
        </div>
      </div>
  )
}

export default CardRecipes
