import classes from '../../MainPage/page.module.scss'

export default function SectionOne() {
  return (
    <section className={classes.sect_one}>
      <div className={classes.sect_one_bg}></div>
      <div className={classes.sect_one_con}>
        <button type="button">Watch Introduction</button>
      </div>
    </section>
  )
}


