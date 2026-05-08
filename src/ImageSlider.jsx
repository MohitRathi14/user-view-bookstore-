import Carousel from 'react-bootstrap/Carousel';
import slide1 from './assets/slide1.svg'
import slide2 from './assets/slide2.svg'
import slide3 from './assets/slide3.svg'
import slide4 from './assets/slide4.svg'

function UncontrolledExample() {
    return (
        <div className="rounded-lg overflow-hidden shadow">
            <Carousel>
                <Carousel.Item>
                    <img src={slide1} className='d-block w-full h-64 object-cover' alt="slide1"></img>
                    <Carousel.Caption>
                        <h3 className="text-white text-xl font-semibold">Discover Bestsellers</h3>
                        <p className="text-white">Find your next favorite book.</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={slide2} className='d-block w-full h-64 object-cover' alt="slide2"></img>
                    <Carousel.Caption>
                        <h3 className="text-white text-xl font-semibold">New Arrivals</h3>
                        <p className="text-white">Fresh picks every week.</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={slide3} className='d-block w-full h-64 object-cover' alt="slide3"></img>
                    <Carousel.Caption>
                        <h3 className="text-white text-xl font-semibold">Exclusive Offers</h3>
                        <p className="text-white">Save more with special discounts.</p>
                    </Carousel.Caption>
                </Carousel.Item>
            </Carousel>
        </div>
    );
}

export default UncontrolledExample;