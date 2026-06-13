import React from 'react'
import { useLocation, useNavigate } from "react-router";
import type { CardRecipesProps } from '../../components/CardRecipes/CardRecipes';
import ListItems from '../../components/ListItems/ListItems';

import styles from "./PrepareRecipe.module.scss";
import { MenuBar } from '../../components/menubar/MenuBar';

import IconClock from '../../../assets/icons/iconClock.svg?react';
import IconChapeu from '../../../assets/icons/iconChapeu.svg?react';
import IconArrowUp from '../../../assets/icons/iconArrowUp.svg?react';
import IconIgredients from '../../../assets/icons/iconIngredients.svg?react';

interface LocalizacaoEstado extends CardRecipesProps {}

export const PrepareRecipe = () => {
    const [isModePreparationOpen, setIsModePreparationOpen] = React.useState(true);
    const [isIngredientsOpen, setIsIngredientsOpen] = React.useState(true);
    
    const location = useLocation();
    const navigate = useNavigate();

    // Resgata o objeto enviado. Caso o usuário entre direto pelo link sem clicar no card, evita quebrar o app usando o 'as LocalizacaoEstado'
    const receita = location.state as LocalizacaoEstado;

    // Se não houver dados de receita (ex: página atualizada direto), mostra um aviso ou botão para voltar
    if (!receita) {
    return (
        <div style={{ padding: '20px', color: '#fff' }}>
            <h2>Nenhuma receita selecionada.</h2>
            <button onClick={() => navigate('/')}>Voltar para o início</button>
        </div>
        );
    }

    return (
    <>
        <div>
            <div className={styles.recipeHeader}>
                <img src={receita.img} alt={receita.title} className={styles.recipeImage}/>
                <div className={styles.recipeHeaderOverlay}>
                    <button className={styles.backButton} onClick={() => navigate(-1)}>
                        <IconArrowUp />
                    </button>
                    <h1>{receita.title}</h1>
                    <div className={styles.recipeInfoContainer}>
                        <span><IconClock /> {receita.time}</span>
                        <span><IconChapeu /> {receita.difficulty}</span>
                        <span>{receita.price}</span>
                    </div>
                </div>
            </div>

            <div className={styles.recipeBodyContainer}>
                <div>
                    <h4 className="title-h3-color-gray">Descrição</h4>
                    <p className={styles.recipeDescription}>{receita.description}</p>
                </div>

                <ListItems title={'Ingredientes'} items={receita.ingredients} IconSVG={IconIgredients}/>

                <ListItems title={'Modo de Preparo'} items={receita.preparation} IconSVG={IconChapeu}/>
            </div>
        </div>

        
          
        <MenuBar />
    </>
    );
}

