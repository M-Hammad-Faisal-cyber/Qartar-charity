import React from 'react'
import HomeHeroSlider from '../components/home/HomeHeroSlider'
import TrustedCommunity from '../components/home/TrustedCommunity'
import DonationImpact from '../components/home/DonationImpact'
import VerifiedCampaigns from '../components/home/VerifiedCampaigns'
import PlatFormSandi from '../components/home/PlatFromSandi'
import PlatFormOverview from '../components/home/PlatFormOverview'
import UsersSayCta from '../components/home/UsersSayCta'
import Faq from '../components/home/Faq'

const Home = () => {
  return (
    <div>
      <HomeHeroSlider />
      <TrustedCommunity />
      <DonationImpact />
      <VerifiedCampaigns />
      <PlatFormSandi />
      <PlatFormOverview />
      <UsersSayCta />
      <Faq /> 
      <h1>Home</h1>
    </div>
  )
}

export default Home
