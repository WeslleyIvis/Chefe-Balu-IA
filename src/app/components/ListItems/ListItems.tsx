import React from 'react'
import styles from './ListItems.module.scss'
import IconCaretDown from '../../../assets/icons/iconCaretDown.svg?react';

export interface ListItemsTypes {
    title: string;
    IconSVG: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    items?: string[];
}

const ListItems: React.FC<ListItemsTypes> = ({title, items, IconSVG }) => {
    const [isToltipOpen, setIsToltipOpen] = React.useState(true)

    return (
        <div className={styles.recipeBodyContainer}>
            {items && (
                <div className={styles.ingredientsContainer}>
                    <div className={styles.toltipHeader} onClick={() => setIsToltipOpen(!isToltipOpen)}>
                        <div className="flex-Gap-5px">
                            <IconSVG className='icon icon-orange'/>
                            <h4 className="title-h3-color-gray">{title}</h4>
                        </div>
                            <IconCaretDown className={`${styles.arrowToltip} ${isToltipOpen ? styles.active: ''}`}/>
                    </div>
                    {isToltipOpen ?
                        <ul className={`${styles.listItems} ${isToltipOpen ? styles.open : ''}`}>
                            {items.map((ingrediente, index) => (
                                <li key={index}>{ingrediente}</li>
                            ))}
                        </ul>
                        :
                        ""
                    }
                    
                </div> 
            )}
        </div>
    )
}

export default ListItems
