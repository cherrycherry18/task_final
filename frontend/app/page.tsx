"use client";

import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { NewCollections } from '../components/NewCollections'
import { AboutUs } from '../components/AboutUs'
import { WhyChooseUs } from '../components/WhyChooseUs'
import { HorizontalBanner } from '../components/HorizontalBanner'
import { ShopByRoom } from '../components/ShopByRoom'
import { SideWallBanner } from '../components/SideWallBanner'
import { ShopByCategories } from '../components/ShopByCategories'
import { ExploreMore } from '../components/ExploreMore'
import { RedefineBanner } from '../components/RedefineBanner'
import { CustomerReviews } from '../components/CustomerReviews'
import { Footer } from '../components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <NewCollections />
      <AboutUs />
      <WhyChooseUs />
      <HorizontalBanner />
      <ShopByRoom />
      <SideWallBanner />
      <ShopByCategories />
      <RedefineBanner />
      <ExploreMore />
      <CustomerReviews />
      <Footer />
    </main>
  )
}