import classes from '../../MainPage/page.module.scss'
import logo from '../../MainPage/img/logo.png'
import arrow_header_right from '../../MainPage/img/arrow_right.png'
import logo_header_1 from '../../MainPage/img/logo_header_1.png'
import logo_header_2 from '../../MainPage/img/logo_header_2.png'
import logo_header_3 from '../../MainPage/img/logo_header_3.png'
import logo_header_4 from '../../MainPage/img/logo_header_4.png'

export default function Header() {
  return (
    <header>
      <nav>
        <div className={classes.nav_con}>
          <div className={classes.nav_left}>
            <img src={logo} alt="Logo" />
          </div>
          <div className={classes.nav_right}>
            <div className={classes.nav_links}>
              <a href="">Our Story</a>
              <a href="">Blog</a>
              <a href="">Contact</a>
              <a href="">Pricing</a>
            </div>
            <div className={classes.nav_buttons}>
              <button type="button">Log in</button>
              <button type="button">Try for free</button>
            </div>
          </div>
        </div>
      </nav>
      <div className={classes.header_con}>
        <div className={classes.header_content}>
          <div className={classes.header_text}>
            <p>Head start your business today!</p>
            <p>
              Consectetur adipiscing elit. Integer sagittis quam magna, quis sollicitudin lorem ornare ut. Nulla et scelerisque mauris.
            </p>
          </div>
          <div className={classes.header_buttons}>
            <button type="button">Get started</button>
            <button type="button">
              Try for free <img src={arrow_header_right} alt="" />
            </button>
          </div>
          <div className={classes.header_logos}>
            <img src={logo_header_1} alt="Partner logo 1" />
            <img src={logo_header_2} alt="Partner logo 2" />
            <img src={logo_header_3} alt="Partner logo 3" />
            <img src={logo_header_4} alt="Partner logo 4" />
          </div>
        </div>
      </div>
    </header>
  )
}


