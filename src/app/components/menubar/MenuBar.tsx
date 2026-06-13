import { useState} from 'react'
import iconHeart from '../../../assets/icons/iconHeart.svg?react';
import iconHome from '../../../assets/icons/iconHome.svg?react';
import iconLight from '../../../assets/icons/iconLight.svg?react';
import iconUser from '../../../assets/icons/iconUser.svg?react';
import styles from './MenuBar.module.scss';

import { useNavigate } from "react-router";

const itemsMenuBar = [
  {
    name: 'Início',
    icon: iconHome,
    navigate: "/homePage"
  },
  {
    name: 'Gerar',
    icon: iconLight,
    navigate: "/homePage"
  },
  {
    name: 'Favoritos',
    icon: iconHeart,
    navigate: "/homePage"
  },
  {
    name: 'Perfil',
    icon: iconUser,
    navigate: "/homePage"
  }
]

export const MenuBar = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const navigate = useNavigate();

  return (
    <section className={styles.containerMenuBar}>
      {
        itemsMenuBar.map((item, index) => {
          const IconeComponente = item.icon;
          
          return (
              <div key={index} className={
                `${styles.menuItem} ${activeTab === index ? styles.active : ''}`
              } 
                onClick={() => {
                  setActiveTab(index)
                  navigate(item.navigate)
                }}
            >
              <IconeComponente />
              <p>{item.name} </p>
            </div>
          )
        })
      }
    </section>
  )
}
