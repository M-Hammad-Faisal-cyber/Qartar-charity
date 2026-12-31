import React from 'react'
import CampaignHero from '../components/campaigns/campaignHero'
import HowItWorks from '../components/campaigns/HowItWorks'
import CampaignsList from '../components/campaigns/CampaignList'
import TestimonialsCta from '../components/campaigns/TestimonialsCta'

const Campaigns = () => {
  return (
    <div>
      <CampaignHero />
      <HowItWorks />
      <CampaignsList />
      <TestimonialsCta />
    </div>
  )
}

export default Campaigns
