import React from 'react'
import HeroPortFolio from '../Components/HeroPortFolio'
import ProjectPortfolio from '../Components/ProjectPortfolio'
import StartProject from '../Components/StartProject'
import SEO from '../Components/SEO'

function Projects() {
  return (
    <>
      <SEO
        title="Our Portfolio | Web Development Projects | LiteHuntTech"
        description="Browse our portfolio of modern websites, business solutions, landing pages and custom React projects built for clients across different industries."
        keywords="web development portfolio, React projects, website portfolio, frontend projects, business websites, LiteHuntTech portfolio"
        url="https://litehunttech.online/portfolio"
      />
      <HeroPortFolio />
      <ProjectPortfolio />
      <StartProject />
    </>
  )
}

export default Projects
