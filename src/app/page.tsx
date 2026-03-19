
'use client'

import AboutAndStats01 from '@/components/shadcn-space/blocks/about-us-01/index'
import AgencyHeroSection from '@/components/shadcn-space/blocks/hero-01/index'



export default function Page() {
  return (
    <div>

        {/* hero-01 */}
        <section>
          <AgencyHeroSection />
        </section>
    

        {/* about-us-section-01 */}
        <section>
          <AboutAndStats01 />
        </section>
    
    </div>
  )
}
