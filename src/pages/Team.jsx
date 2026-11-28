import { ArrowRight } from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Button from '../components/ui/Button.jsx'
import TeamSection from '../components/sections/TeamSection.jsx'
import CtaSection from '../components/sections/CtaSection.jsx'
import TeamHeroCollage from '../components/hero/TeamHeroCollage.jsx'
import { teamIntro } from '../data/team.js'

export default function Team() {
  return (
    <>
      <PageMeta
        title="Meet the Team"
        description="Meet the SmartTech Digital Centre team: Given Kalulu, Brian Mwape, Isaac Chundwe, and Danny Mwansa, covering creative media, graphic design, software engineering, and technical support."
      />

      <PageHero
        eyebrow="Meet our team"
        title="Creativity, technical expertise, and innovation in one team."
        description={`${teamIntro} You work with named specialists across creative media, graphic design, software engineering, and technical support, with representatives serving Chibombo, Kabwe, Lusaka, and Ndola.`}
        aside={<TeamHeroCollage />}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#team">
            Meet the specialists
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="secondary">
            Work with us
          </Button>
        </div>
      </PageHero>

      <TeamSection
        id="team"
        eyebrow="The people behind the work"
        title="Four specialists. One standard of work."
        description="Creative media, design, software engineering, and technical support are handled in house by the same team you speak to. Here is who does what, and how to reach the team on WhatsApp."
      />

      <CtaSection
        title="Talk to the person who will do the work."
        description="Tell us what you need and we will connect you with the right specialist, with a clear scope and quotation before anything starts."
      />
    </>
  )
}
