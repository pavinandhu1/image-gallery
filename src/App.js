
import ImageCard from './Imagecard';
import Navbar from './navbar';
import GerberaDaisy from "./assets/images/p1.jpg"
import Tiger from "./assets/images/p2.jpg"
import bear from "./assets/images/p3.jpg"
import AmazonRainforest from "./assets/images/p4.jpg"
import BaliBeach from "./assets/images/p5.jpg"
import DaintreeForest from "./assets/images/p6.jpg"
import SherwoodForest from "./assets/images/p7.jpg"
import WhitehavenBeach from "./assets/images/p8.jpg"
import Alps from "./assets/images/p9.jpg"
import Tulip from "./assets/images/p10.jpg"
import Lion from "./assets/images/p11.jpg"
import TajMahal from "./assets/images/p12.jpg"


function App() {

    const images = [
        {
            id: 1,
            name: "Gerbera Daisy",
            image: GerberaDaisy
        },
        {
            id: 2,
            name: "Tiger",
            image: Tiger
        },
        {
            id: 3,
            name: "Bear",
            image: bear
        },
        {
            id: 4,
            name: "AmazonRainforest",
            image: AmazonRainforest
        },
        {
            id: 5,
            name: "Bali Beach",
            image: BaliBeach
        },
        {
            id: 6,
            name: "Daintree Forest",
            image: DaintreeForest
        },
        {
            id: 7,
            name: "Sherwood Forest",
            image: SherwoodForest
        },
        {
            id: 8,
            name: "Whitehaven Beach",
            image: WhitehavenBeach
        },
        {
            id: 9,
            name: "Alps",
            image: Alps
        },
        {
            id: 10,
            name: "Tulip",
            image: Tulip
        },
        {
            id: 11,
            name: "Lion",
            image: Lion
        },
        {
            id: 12,
            name: "Taj Mahal",
            image: TajMahal
        }
    ];

    return (
        <div>
            <Navbar />
            <h1>Explore Images</h1>

            <div className="gallery">
                {images.map(function(item) {
                    return (
                        <ImageCard  
                            key={item.id}
                            name={item.name}
                            image={item.image}
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default App;
