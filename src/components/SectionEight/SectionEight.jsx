import classes from '../../MainPage/page.module.scss'
import { useSubscribe } from '../../hooks/useApi'

export default function SectionEight() {
  const { email, setEmail, subscribe } = useSubscribe()

  const handleSubmit = (e) => {
    e.preventDefault()
    subscribe()
  }

  return (
    <section className={classes.sect_eight}>
      <div className={classes.con}>
        <div className={classes.content}>
          <div className={classes.text}>
            <p>Stay up to date with the latest news from the Startup world!</p>
            <p>
              Etiam volutpat ligula nec orci egestas, at porta massa tempor. Proin rutrum, purus in convallis pharetra, risus leo sagittis.
            </p>
          </div>
          <form onSubmit={handleSubmit} className={classes.email}>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">Subscribe</button>
          </form>
          <div className={classes.terms}>
            <p>By clicking Subscribe you're confirming that you agree with our Terms and Conditions.</p>
          </div>
        </div>
      </div>
      <div className={classes.bg}></div>
    </section>
  )
}


