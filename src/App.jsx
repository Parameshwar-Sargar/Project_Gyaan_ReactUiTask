
import AboutSection from './AboutSection/AboutSection'
import HeroSlider from './HeroSlider/HeroSlider'
import Navbar from './Navbar/Navbar'
import ServicesSection from './ServicesSection/ServicesSection'
import CaseStudiesSection from './CaseStudiesSection/CaseStudiesSection'
import WhyChooseSection from './WhyChooseSection/WhyChooseSection'
import StorySection from './StorySection/StorySection'
import NewsSection from './NewsSection/NewsSection'
import Testimonials from './TESTIMONIALS/Testimonials'
import ContactSection from './ContactSection/ContactSection'
import Footer from './Footer/Footer'

function App() {
 

  return (
    <>
      <Navbar />
      <HeroSlider />
      
      <AboutSection/>
      <ServicesSection/>
      <CaseStudiesSection/>
      <WhyChooseSection/>
      <StorySection/>
      <NewsSection/>
      <Testimonials/>
      <ContactSection/>
      <Footer/>
    </>
  )
}

export default App
