import classes from '../../MainPage/page.module.scss'
import card from '../../MainPage/img/card.png'
import circle from '../../MainPage/img/circle.png'

export default function Plan({ plan, monthly, yearly, bonus1, bonus2, bonus3, bonus4, bonus5 }) {
  const bonuses = [bonus1, bonus2, bonus3, bonus4, bonus5]

  return (
    <div className={classes.plan}>
      <div className={classes.image}>
        <img src={card} alt={`${plan} plan`} />
      </div>
      <div className={classes.desc}>
        <p>{plan} plan</p>
        <p>
          ${monthly} <span>/mo</span>
        </p>
        <p>or ${yearly} yearly</p>
      </div>
      <div className={classes.line}></div>
      <div className={classes.main_text}>
        <div className={classes.includes}>
          <p>Includes:</p>
        </div>
        <div className={classes.bonuses}>
          {bonuses.map((bonus, index) => (
            <p
              key={index}
              style={bonus == null ? { opacity: 0 } : { opacity: 1 }}
            >
              <img src={circle} alt="" />
              {bonus}
            </p>
          ))}
        </div>
      </div>
      <div className={classes.button}>
        <button type="button">Get started</button>
      </div>
    </div>
  )
}


