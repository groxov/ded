import classes from '../../MainPage/page.module.scss'
import logo_white from '../../MainPage/img/logo_white.png'
import insta from '../../MainPage/img/insta.png'
import face from '../../MainPage/img/face.png'
import twit from '../../MainPage/img/twit.png'

export default function Footer() {
  return (
    <footer>
      <div className={classes.con}>
        <div className={classes.top}>
          <div className={classes.info}>
            <img src={logo_white} alt="Logo" />
            <p>
              Address: <br /> Level 1, 12 Nikola Tesla street, Niš, Serbia
            </p>
            <p>
              Contact: <br /> 1800 123 4567 <br /> info@startico.io
            </p>
          </div>
          <div className={classes.lists}>
            <ul>
              <p>Pages</p>
              <li><a href="">Home v1</a></li>
              <li><a href="">Home v2</a></li>
              <li><a href="">Home v3</a></li>
              <li><a href="">About v1</a></li>
              <li><a href="">About v2</a></li>
              <li><a href="">About v3</a></li>
              <li><a href="">Contact v1</a></li>
              <li><a href="">Contact v2</a></li>
              <li><a href="">Contact v3</a></li>
              <li><a href="">Blog</a></li>
              <li><a href="">Pricing</a></li>
              <li><a href="">Log in</a></li>
              <li><a href="">Sign up</a></li>
            </ul>
            <ul>
              <p>CMS pages</p>
              <li><a href="">Blog Post</a></li>
              <li><a href="">Blog Categories</a></li>
            </ul>
            <ul>
              <p>Utility pages</p>
              <li><a href="">Style guide</a></li>
              <li><a href="">Licenses</a></li>
              <li><a href="">Changelog</a></li>
              <li><a href="">404</a></li>
              <li><a href="">Password</a></li>
            </ul>
          </div>
        </div>
        <div className={classes.bot}>
          <div className={classes.line}></div>
          <div className={classes.copy}>
            <div className={classes.copyright}>
              <p>© Startico by Minima Square. Powered by Webflow.</p>
            </div>
            <div className={classes.socials}>
              <a href=""><img src={insta} alt="Instagram" /></a>
              <a href=""><img src={twit} alt="Twitter" /></a>
              <a href=""><img src={face} alt="Facebook" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}


