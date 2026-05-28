import { useState} from 'react'
import iconHeart from '../../../assets/icons/iconHeart.svg?react';
import iconHome from '../../../assets/icons/iconHome.svg?react';
import iconLight from '../../../assets/icons/iconLight.svg?react';
import iconUser from '../../../assets/icons/iconUser.svg?react';
import styles from './MenuBar.module.scss';

const itemsMenuBar = [
  {
    name: 'Início',
    icon: iconHome
  },
  {
    name: 'Gerar',
    icon: iconLight
  },
  {
    name: 'Favoritos',
    icon: iconHeart
  },
  {
    name: 'Perfil',
    icon: iconUser
  }
]

export const MenuBar = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section className={styles.containerMenuBar}>
      {
        itemsMenuBar.map((item, index) => {
          const IconeComponente = item.icon;
          
          return (
              <div key={index} className={
                `${styles.menuItem} ${activeTab === index ? styles.active : ''}`
              } 
                onClick={() => setActiveTab(index)}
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
