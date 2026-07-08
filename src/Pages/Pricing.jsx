import React from 'react'
import HeroPricing from '../Components/HeroPricing'
import OffersPricing from '../Components/OffersPricing'
import CommonQuerryPricing from '../Components/CommonQuerryPricing'
import SEO from '../Components/SEO'

function Pricing() {
  return (
    <>
      <SEO
        title="Website Development Pricing | Affordable Web Solutions | LiteHuntTech"
        description="Explore affordable pricing plans for website development, landing pages, business websites and custom React applications tailored to your business needs."
        keywords="website pricing, web development cost, React website pricing, affordable website development, business website packages"
        url="https://litehunttech.online/pricing"
      />
      <HeroPricing />
      <OffersPricing />
      <CommonQuerryPricing />
    </>
  )
}

export default Pricing
