import React from 'react'
import DonorSlider from '../components/donor/DonorSlider'
import CorporateSponsorship from '../components/donor/CorporateSponsorship'
import PaymentMethods from '../components/donor/PaymentMethods'
import ActiveCampaigns from '../components/donor/ActiveCampaigns'
import DonationTransparency from '../components/donor/DonationTransparency'
import ChooseUs from '../components/donor/ChooseUs'

const Donor = () => {
  return (
    <div>
        <DonorSlider />
        <CorporateSponsorship />
        <PaymentMethods />
        <ActiveCampaigns />
        <DonationTransparency/>
        <ChooseUs />
        <h1>Donor page</h1>
      
    </div>
  )
}

export default Donor
