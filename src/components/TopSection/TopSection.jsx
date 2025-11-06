import classes from '../../MainPage/page.module.scss'
import cross from '../../MainPage/img/cross.png'

export default function TopSection() {
  function closeTopSection() {
    const topSection = document.getElementById('top-section')
    if (topSection) {
      topSection.style.display = 'none'
    }
  }

  return (
    <div className={classes.top_section} id="top-section">
      <div className={classes.top_con}>
        <p>Explore all our services.</p>
        <img src={cross} alt="Close" onClick={closeTopSection} />
      </div>
    </div>
  )
}


