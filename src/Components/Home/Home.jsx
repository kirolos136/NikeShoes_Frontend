import ImageSwitcher from "../imageSwitcher/ImageSwitcher";
import "./Home.css";

const Home = () =>{
    return(
        <section id="home" className="homeSection">
            <div className="homeContentDiv">
                <p className="homeFirstpTag">Our handmade Collection</p>
                <h1 className="homeHeader">
                    <span className="homeFirstSpan">The New Arrival</span>
                    <br />
                    <span className="homeSecondSpan">Nike</span> Shoes
                </h1>
                <p className="homeSecondpTag">Discover Stylish nike arrival quality
                    <br />
                    comfort and innovation for your active life
                </p>
                <button className="homeButton">
                    Shop Now
                </button>
                <div className="homeStatistics">
                    <h2>
                        1k+ 
                        <br />
                        Brands
                    </h2>
                    <h2>
                        100+
                        <br />
                        Shops
                    </h2>
                    <h2>
                        250k+
                        <br />
                        Customers
                    </h2>
                </div>
            </div>
            <ImageSwitcher/>
        </section>
    )
}

export default Home;