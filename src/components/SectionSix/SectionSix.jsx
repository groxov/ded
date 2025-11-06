import classes from '../../MainPage/page.module.scss'
import Plan from '../Plan/Plan'

export default function SectionSix({ plans }) {
  return (
    <section className={classes.sect_six}>
      <div className={classes.con}>
        <div className={classes.text}>
          <p>Pricing</p>
          <p>Pricing plans</p>
          <p>Suspendisse mattis porttitor gravida et malesuada fames.</p>
        </div>
        <div className={classes.plans}>
          {plans && plans.length > 0 ? (
            plans.slice(0, 3).map((plan, index) => (
              <Plan
                key={index}
                plan={plan?.name}
                monthly={plan?.monthly}
                yearly={plan?.yearly}
                bonus1={plan?.bonus1}
                bonus2={plan?.bonus2}
                bonus3={plan?.bonus3}
                bonus4={plan?.bonus4}
                bonus5={plan?.bonus5}
              />
            ))
          ) : (
            <p>Loading plans...</p>
          )}
        </div>
      </div>
    </section>
  )
}

