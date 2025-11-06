import classes from '../../MainPage/page.module.scss'
import Comment from '../Comment/Comment'

export default function SectionFive({ comments }) {
  return (
    <section className={classes.sect_five}>
      <div className={classes.con}>
        <div className={classes.top_text}>
          <p>A words from our customers</p>
          <p>Eu turpis vel, maximus condimentum turpis faucibus dictum accumsan.</p>
        </div>
        <div className={classes.comments}>
          {comments && comments.length > 0 ? (
            comments.slice(0, 6).map((comment, index) => (
              <Comment
                key={index}
                rating={comment?.rating}
                text={comment?.text}
                image={comment?.photo}
                name={comment?.name}
                position={comment?.position}
              />
            ))
          ) : (
            <p>Loading comments...</p>
          )}
        </div>
      </div>
    </section>
  )
}

