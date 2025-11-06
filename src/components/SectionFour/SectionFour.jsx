import classes from '../../MainPage/page.module.scss'
import block from '../../MainPage/img/block.png'
import time from '../../MainPage/img/time.png'
import head from '../../MainPage/img/head.png'
import arrow_right_black from '../../MainPage/img/arrow_right_black.png'

export default function SectionFour() {
  const features = [
    {
      image: block,
      title: 'No meetings',
      description: 'Porta non eros. Ut finibus viverra neque, sed vestibulum tellus volutpat ac cras at massa.'
    },
    {
      image: time,
      title: '24/7 customer support',
      description: 'Praesent consequat erat in orci lobortis, in accumsan orci vestibulum nam et dictum.'
    }
  ]

  return (
    <section className={classes.sect_four}>
      <div className={classes.con}>
        <div className={classes.left}>
          <div className={classes.tag}>
            <p>Efficient</p>
          </div>
          <div className={classes.text}>
            <p>Straight to the point</p>
            <p>
              Vivamus ante dolor, condimentum eget dignissim vitae, malesuada sed urna. Aenean consequat risus tortor, quis porta.
            </p>
          </div>
          <div className={classes.adds}>
            {features.map((feature, index) => (
              <div key={index} className={classes.add}>
                <div className={classes.image}>
                  <img src={feature.image} alt={feature.title} />
                </div>
                <div className={classes.title}>
                  <p>{feature.title}</p>
                </div>
                <div className={classes.desc}>
                  <p>{feature.description}</p>
                </div>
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
        <div className={classes.right}>
          <div className={classes.box}>
            <div className={classes.text}>
              <p>74%</p>
              <p>Increased in productivity</p>
            </div>
            <div className={classes.img}>
              <img src={head} alt="Productivity" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


