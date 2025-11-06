import classes from '../../MainPage/page.module.scss'
import sect_three_one from '../../MainPage/img/sect_three_one.png'
import sect_three_two from '../../MainPage/img/sect_three_two.png'
import sect_three_three from '../../MainPage/img/sect_three_three.png'
import arrow_right_black from '../../MainPage/img/arrow_right_black.png'

export default function SectionThree() {
  const cards = [
    {
      image: sect_three_one,
      title: 'Better results',
      description: 'Vestibulum posuere odio id purus maximus, vel condimentum nunc tincidunt. Duis sit amet vulputa.'
    },
    {
      image: sect_three_two,
      title: 'Less paper work',
      description: 'Duis convallis eros eu dolor posuere, sit amet mollis turpis elementum. Aliquam ut sapien enim.'
    },
    {
      image: sect_three_three,
      title: 'More profit',
      description: 'Donec tincidunt est pellentesque, ullamcorper quam sed, aliquam eros. Proin finibus luctus nisi.'
    }
  ]

  return (
    <section className={classes.sect_three}>
      <div className={classes.con}>
        <div className={classes.text}>
          <p>Building your very own Startup has never been simpler</p>
          <p>
            Aenean dui justo, tempus sed odio ut, convallis accumsan nunc. Phasellus mauris sem, porta eu turpis vel, maximus condimentum turpis.
          </p>
        </div>
        <div className={classes.cards}>
          {cards.map((card, index) => (
            <div key={index} className={classes.card}>
              <img src={card.image} alt={card.title} />
              <p>{card.title}</p>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
        <div className={classes.buttons}>
          <button type="button">Get started</button>
          <button type="button">
            Try for free<img src={arrow_right_black} alt="" />
          </button>
        </div>
      </div>
    </section>
  )
}


