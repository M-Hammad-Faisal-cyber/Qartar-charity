import React from 'react'
import DonorSlider from '../components/donor/DonorSlider'
import CorporateSponsorship from '../components/donor/CorporateSponsorship'
import PaymentMethods from '../components/donor/PaymentMethods'

const Donor = () => {
  return (
    <div>
        <DonorSlider />
        <CorporateSponsorship />
        <PaymentMethods />
        <h1>Donor page</h1>
      
    </div>
  )
}

export default Donor
