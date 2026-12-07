 import { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
import SwiperCore from 'swiper'
import 'swiper/css/bundle'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { ListingItem } from '../components/ListingItem'

export const Home = () => {
  const [offerListings, setOfferListings] = useState([])
  const [rentListings, setRentListings] = useState([])
  const [saleListings, setSaleListings] = useState([])

  SwiperCore.use([Navigation])

  console.log(offerListings);
  useEffect(() => {
    const fetchOfferListings = async () => {
      try {
        const res = await fetch('/api/listing/get?offer=true&limit=4')
        const data = await res.json()
        setOfferListings(data)
        fetchRentListings()
      } catch (error) {
        console.log(error);
      }
    }
    
    const fetchRentListings = async () => {
      try {
        const res = await fetch('/api/listing/get?type=rent&limit=4')
        const data = await res.json()
        setRentListings(data)
        fetchSaleListings()
      } catch (error) {
        console.log(error);
      }
    }

    const fetchSaleListings = async () => {
      try {
        const res = await fetch('/api/listing/get?type=sale&limit=4')
        const data = await res.json()
        setSaleListings(data)
      } catch (error) {
        console.log(error);
      }
    }

    fetchOfferListings()
  }, [])  
  return(
    <div>
      <div className="flex flex-col gap-6 p-28 max-w-6xl text-left">
        <h3 className="text-slate-700 font-bold text-3xl lg:text-6xl">
          Find your next <span className="text-slate-500">perfect</span>
          <br/>
          place with ease
        </h3>  
        <div className="text-gray-500 text-xs sm:text-sm">
          Estate is the best place to find your next perfect place to live.
          <br/>
          We have a wide range of properties for you to choose from.
        </div>
        <Link to="/search" className="text-xs sm:text-sm text-blue-800 font-bold hover:underline">
          Let's get started...
        </Link> 
      </div>
      <Swiper navigation>
        {
          offerListings && offerListings.length > 0 && 
          offerListings.map((listing) => (
            <SwiperSlide>
              <div style={{background: `url(${listing.imagesUrls[0]}) center no-repeat`, backgroundSize: "cover"}} className='h-125' key={listing._id}>
              </div>  
            </SwiperSlide>  
          ))  
        }
      </Swiper>
      <div className="flex flex-col p-3 gap-8 my-10 max-w-6xl mx-auto">
        {
          offerListings && offerListings.length > 0 && (
            <div>
              <div className="my-3">
                <h2 className="text-2xl font-semibold text-slate-800">Recent Offers</h2>
                <Link className="text-blue-800 hover:underline" to={'/search?offer=true'}>
                  Show more offers
                </Link>
              </div>
              <div className="flex flex-wrap gap-4">
                {
                  offerListings.map((listing) => (
                    <ListingItem key={listing._id} listing={listing} />
                  ))
                }  
              </div>
            </div>
          )
        }
        {
          rentListings && rentListings.length > 0 && (
            <div>
              <div className="my-3">
                <h2 className="text-2xl font-semibold text-slate-800">Recent places for rent</h2>
                <Link className="text-blue-800 hover:underline" to={'/search?type=rent'}>
                  Show more places for rent
                </Link>
              </div>
              <div className="flex flex-wrap gap-4">
                {
                  rentListings.map((listing) => (
                    <ListingItem key={listing._id} listing={listing} />
                  ))
                }  
              </div>
            </div>
          )
        }
        {
          saleListings && saleListings.length > 0 && (
            <div>
              <div className="my-3">
                <h2 className="text-2xl font-semibold text-slate-800">Recent places for sale</h2>
                <Link className="text-blue-800 hover:underline" to={'/search?type=sale'}>
                  Show more places for sale
                </Link>
              </div>
              <div className="flex flex-wrap gap-4">
                {
                  saleListings.map((listing) => (
                    <ListingItem key={listing._id} listing={listing} />
                  ))
                }  
              </div>
            </div>
          )
        }
      </div>

    </div>
  )
}
