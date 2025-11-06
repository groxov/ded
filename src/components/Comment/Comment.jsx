import classes from '../../MainPage/page.module.scss'
import star from '../../MainPage/img/star.png'

export default function Comment({ rating, text, image, name, position }) {
  return (
    <div className={classes.comment}>
      <div className={classes.rating}>
        {[1, 2, 3, 4, 5].map((starNum) => (
          <img
            key={starNum}
            src={star}
            alt={`Star ${starNum}`}
            style={rating >= starNum ? { opacity: 1 } : { opacity: 0 }}
          />
        ))}
      </div>
      <div className={classes.main_text}>
        <p>{text}</p>
      </div>
      <div className={classes.person}>
        <div className={classes.image}>
          <img src={image} alt={name} />
        </div>
        <div className={classes.info}>
          <p>{name}</p>
          <p>{position}</p>
        </div>
      </div>
    </div>
  )
}


