import classes from '../../MainPage/page.module.scss'
import Blog from '../Blog/Blog'

export default function SectionSeven({ blogs }) {
  return (
    <section className={classes.sect_seven}>
      <div className={classes.con}>
        <div className={classes.text}>
          <p>Blog</p>
          <p>Our latest blogs</p>
          <p>Accumsan semper euismod dolor vitae metus.</p>
        </div>
        <div className={classes.blogs}>
          {blogs && blogs.length > 0 ? (
            blogs.slice(0, 3).map((blog, index) => (
              <Blog
                key={index}
                image={blog?.image}
                tag={blog?.tag}
                time={blog?.time}
                title={blog?.title}
                desc={blog?.desc}
              />
            ))
          ) : (
            <p>Loading blogs...</p>
          )}
        </div>
        <div className={classes.button}>
          <button type="button">View all</button>
        </div>
      </div>
    </section>
  )
}

