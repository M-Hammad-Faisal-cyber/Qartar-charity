import React from 'react'
import WhoWeAre from '../components/about/WhoWeAre'
import WhatIsSandi from '../components/about/WhatIsScandi'
import MissionVision from '../components/about/MissionVision'
import OverSightCompliance from '../components/about/OverSightCompliance'
import JoinCta from '../components/about/JoinCta'

const About = () => {
  return (
    <div>
      <WhoWeAre />
      <WhatIsSandi />
      <MissionVision />
      <OverSightCompliance />
      <JoinCta />
      <h1>about</h1>
    </div>
  )
}

export default About
