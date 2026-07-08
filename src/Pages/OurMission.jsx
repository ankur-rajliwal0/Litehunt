
import React from 'react'
import HeroOurMission from '../Components/HeroOurMission'
import TheMission from '../Components/TheMission'
import Pillers from '../Components/Pillers'
import ReadyEngeneer from '../Components/ReadyEngeneer'
import SEO from '../Components/SEO'

function OurMission() {
  return (
    <>
      <SEO
        title="Our Mission | Building Modern Digital Experiences | LiteHuntTech"
        description="Our mission is to empower businesses with modern, responsive and SEO-friendly websites that drive growth, engagement and long-term success."
        keywords="our mission, digital solutions, modern web development, responsive website, business growth, LiteHuntTech"
        url="https://litehunttech.online/our-mission"
      />
      <div className='bg-[#051424]'>
        <HeroOurMission />
        <TheMission />
        <Pillers />
        <ReadyEngeneer />
      </div>
    </>
  )
}

export default OurMission
