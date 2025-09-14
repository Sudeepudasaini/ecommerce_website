import React from 'react'
import MainBanner from '../Components/MainBanner'
import Categories from '../Components/Categories'
import BestSeller from '../Components/BestSeller'
import BottomBanner from '../Components/BottomBanner'
import NewsLetter from '../Components/NewsLetter'
import TopRated from '../Components/TopRated';
import Recommendation from '../Components/Recommendation'

const Home = () => {
  return (
    <div className='mt-10'>
        <MainBanner/>
      <Categories/>
    <Recommendation /> 
       <TopRated />
      <BestSeller/>
      <BottomBanner/>
      <NewsLetter/>
    </div>
  )
}

export default Home
