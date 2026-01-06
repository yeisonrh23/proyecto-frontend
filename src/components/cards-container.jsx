
import Card from './cards'
import IconsSupervisor from '../assets/images/icon-supervisor.svg'
import IconsTeamBuilder from '../assets/images/icon-team-builder.svg'
import IconsKarma from '../assets/images/icon-karma.svg'
import IconsCalculator from '../assets/images/icon-calculator.svg'


const CardsContainer = () => {
/*Creamos las tarjetas con cada parametro, esto deberia ser jalado desde el backend pero este proyecto
es simple*/
    const services=[
    {
        id: 1,
        title:'Supervisor',
        description:'Monitors activity to identify project roadblocks',
        img: IconsSupervisor,
        color: 'bg-Cyan'
    },

    {
        id: 2,
        title: 'Team Builder',
        description:'Scans our talent network to create the optimal team for your project',
        img: IconsTeamBuilder,
        color: 'bg-Red'

    },

    {
        id: 3,
        title: 'Karma',
        description:'Regularly evalutes our talent to ensure quality',
        img: IconsKarma,
        color: 'bg-Orange'

    },

    {
        id: 4,
        title: 'Calculator',
        description:'Uses data from past projects to provide better delivery estimates',
        img: IconsCalculator,
        color: 'bg-Blue'/*aca colocamos el color de cada tarjeta que esta establecido en el index.css
        ahi se crearon los distintos colores*/ 

    },
]

/*Aqui realizamos un recorrido de los 4 valores*/ 
  return (
    <section className='flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-[30px]'>
        
            <Card {...services[0]}/>
            <div className='flex flex-col gap-6 xl:gap-[30px]'>
                <Card {...services[1]}/>
                <Card {...services[2]}/>
            </div>
            <Card {...services[3]}/>
        
    </section>
  ) 
}

export default CardsContainer


