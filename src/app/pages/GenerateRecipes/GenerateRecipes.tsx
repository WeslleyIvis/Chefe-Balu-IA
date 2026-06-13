
import { MenuBar } from '../../components/menubar/MenuBar';
import { useNavigate } from "react-router";
import styles from "./GenerateRecipes.module.scss";

import IconArrowUp from '../../../assets/icons/iconArrowUp.svg?react';
import IconLight from '../../../assets/icons/iconLight.svg?react';
import IconGrid from '../../../assets/icons/iconGrid.svg?react';

import CardRecipes from '../../components/CardRecipes/CardRecipes';

export const GenerateRecipes = () => {
  const lista_receitas = [
   {
    title: 'Fricassê de Frango',
    description: 'Um clássico cremoso e super prático, coberto com queijo derretido e batata palha crocante.',
    time: '40m',
    difficulty: 'Fácil',
    price: 'R$ 42,00',
    img: 'https://i.pinimg.com/736x/8a/81/0c/8a810cdb5bb63647893b60da582382b6.jpg',
    ingredients: [
      'Peito de frango desfiado',
      'Creme de leite',
      'Milho verde em conserva',
      'Requeijão cremoso',
      'Queijo muçarela',
      'Batata palha'
    ],
    preparation: [
      'Bata no liquidificador o milho, o creme de leite e o requeijão até formar um creme homogêneo.',
      'Em uma panela, misture o frango desfiado com o creme batido e cozinhe por 5 minutos mexendo bem.',
      'Despeje a mistura em um refratário, cubra com uma camada generosa de queijo muçarela.',
      'Leve ao forno a 180°C por 15 minutos para gratinar o queijo.',
      'Retire do forno, espalhe a batata palha por cima e sirva quente.'
    ]
  },
  {
    title: 'Macarrão Carbonara',
    description: 'A autêntica receita italiana que cria um molho super aveludado usando apenas ovos e queijo.',
    time: '25m',
    difficulty: 'Média',
    price: 'R$ 28,00',
    img: 'https://i.pinimg.com/736x/d5/13/84/d513842a5df920975b0354d8d2df06ea.jpg',
    ingredients: [
      'Macarrão espaguete',
      'Bacon ou Panceta em cubos',
      'Gemas de ovo',
      'Queijo parmesão ralado',
      'Pimenta-do-reino preta',
      'Sal'
    ],
    preparation: [
      'Cozinhe o espaguete em uma panela com água fervente salgada até ficar al dente.',
      'Enquanto o macarrão cozinha, frite o bacon na própria gordura em uma frigideira grande até dourar e reserve.',
      'Em uma tigela pequena, bata as gemas de ovo com o queijo parmesão ralado e muita pimenta-do-reino até formar uma pasta.',
      'Escorra o macarrão guardando uma concha da água do cozimento.',
      'Com o fogo da frigideira desligado, junte o macarrão ao bacon, adicione a mistura de ovos e um pouco da água salgada, mexendo vigorosamente para criar o molho cremoso sem cozinhar os ovos.'
    ]
  },
  {
    title: 'Escondidinho de Carne Seca',
    description: 'Combinação perfeita do purê rústico de mandioca com o recheio bem temperado de carne seca desfiada.',
    time: '60m',
    difficulty: 'Média',
    price: 'R$ 55,00',
    img: 'https://i.pinimg.com/736x/e4/1f/1b/e41f1b221ad045c1538a506fd3dfefe9.jpg',
    ingredients: [
      'Carne seca dessalgada e desfiada',
      'Mandioca cozida',
      'Leite',
      'Manteiga',
      'Cebola e alho picados',
      'Queijo coalho ralado'
    ],
    preparation: [
      'Amasse a mandioca ainda quente e misture com o leite e a manteiga até virar um purê liso.',
      'Em outra panela, refogue o alho e a cebola na manteiga, adicione a carne seca desfiada e cozinhe por alguns minutos.',
      'Em um refratário, monte uma camada fina de purê, adicione todo o recheio de carne seca e cubra com o restante do purê.',
      'Salpique o queijo coalho ralado por cima da última camada.',
      'Leve ao forno a 200°C por cerca de 20 minutos ou até que a superfície esteja bem dourada e crocante.'
    ]
  }
    
  ]

  const navigate = useNavigate();

  return (
    <div className={styles.containerGenerateRecipes}>
      <div className={styles.containerHeaderInfos}>
        <IconArrowUp className={styles.IconArrow} onClick={() => navigate(-1)}/>
        <div className={styles.flexColumnGap10}>
            <div className={styles.flexGap20}>
                <IconLight className={styles.iconLight}/>
                <p className="title-h3-color-gray">Sugestões da IA</p>
            </div>
            <p className="text-p-description-low">3 receitas com seus ingredientes</p>
        </div>
      </div>

      <div className={`${styles.flexGap20} ${styles.containerCardInfo}`}>
        <IconLight className={styles.iconLight}/>
        <p>As receitas estão ordenadas por melhor custo-benefício</p>
      </div>

      <div className={styles.flexGap10}>
        <IconGrid className="icon icon-orange"/>
        <p className="text-p-description-medium">Visualizar em Grid</p>
      </div>

      {lista_receitas.map((item, index) => (
        <CardRecipes 
          key={index}
          title={item.title}
          description={item.description}
          time={item.time}
          difficulty={item.difficulty}
          price={item.price}
          ingredients={item.ingredients}
          preparation={item.preparation}
          img={item.img}
        />
      ))}

      <MenuBar />
    </div>
  )
}


