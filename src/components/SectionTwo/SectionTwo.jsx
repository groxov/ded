import classes from '../../MainPage/page.module.scss'
import graph from '../../MainPage/img/graph.png'
import arrow_right_black from '../../MainPage/img/arrow_right_black.png'

export default function SectionTwo() {
  return (
    <section className={classes.sect_two}>
      <div className={classes.sect_two_con}>
        <div className={classes.sect_two_left}>
          <div className={classes.sect_two_left_block}>
            <div className={classes.sect_two_left_block_text}>
              <p>86%</p>
              <p>Increased in sales</p>
            </div>
            <div className={classes.sect_two_left_block_img}>
              <img src={graph} alt="Graph" />
            </div>
          </div>
        </div>
        <div className={classes.sect_two_right}>
          <div className={classes.sect_two_right_con}>
            <div className={classes.tag}>
              <p>Speed</p>
            </div>
            <div className={classes.title}>
              <p>Faster than ever before</p>
            </div>
            <div className={classes.desc}>
              <p>
                Morbi tristique cursus diam, at viverra felis malesuada eu. Duis iaculis velit ac urna fermentum interdum. Ut auctor vitae nisi eget varius. Phasellus rutrum pellentesque lectus pulvinar dapibus aenean dui justro, tempus sed oido.
              </p>
            </div>
            <div className={classes.buttons}>
              <button type="button">Get started</button>
              <button type="button">
                Try for free<img src={arrow_right_black} alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


