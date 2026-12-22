import React from 'react'
import WhoWeAre from '../components/about/WhoWeAre'
import WhatIsSandi from '../components/about/WhatIsScandi'
import MissionVision from '../components/about/MissionVision'
import OverSightCompliance from '../components/about/OverSightCompliance'
import JoinCta from '../components/about/JoinCta'
import AboutHero from '../components/about/AboutHero'

const About = () => {
  return (
    <div>
      <AboutHero />
      <WhoWeAre />
      <WhatIsSandi />
      <MissionVision />
      <OverSightCompliance />
      <JoinCta />
    </div>
  )
}

export default About
