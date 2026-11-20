import { Link } from "react-router-dom"
import { heroStyles} from "./mainStyles"

function HeroSection(){

return(
    <section className={heroStyles.heroContainer}>
        <video src="/video/hero.mp4" autoPlay muted loop playsInline className={heroStyles.video}></video>
        <h1 className={heroStyles.title}>
            <span className={heroStyles.headingSpan}> SNOW<span className={heroStyles.nameStyle}>M.I.A</span></span> <br/> 
            skate with confidence</h1>
        <p className={heroStyles.subtitle}>Structured roller skating training for beginners and advanced skaters, skating classes available for all age group,  four years and above</p>
       <Link to="/SignUp" className={heroStyles.heroBtn}>Get Started</Link>
      {/* <div className={mainStyle.herSecOverlay}></div> */}
    </section>
)
}
export default HeroSection