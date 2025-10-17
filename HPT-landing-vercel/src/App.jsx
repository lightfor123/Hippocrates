import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, FlaskConical, HeartPulse, Landmark, Microscope, Network, Shield, Users, Vote, Rocket, Twitter, Globe2, Mail, BookOpen } from 'lucide-react'
import { Button } from './components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card.jsx'
import { Input } from './components/ui/input.jsx'

const NavLink = ({ href, children }) => (<a href={href} className='text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors'>{children}</a>)
const Section = ({ id, children, className = '' }) => (<section id={id} className={`max-w-6xl mx-auto px-4 md:px-6 ${className}`}>{children}</section>)

export default function App() {
  return (
    <div className='min-h-screen bg-gradient-to-b from-background via-background to-muted/30 text-foreground'>
      <header className='sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-border/50'>
        <Section className='flex items-center justify-between py-3'>
          <div className='flex items-center gap-3'>
            <div className='size-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold'>H</div>
            <div>
              <div className='font-semibold leading-tight'>Hippocrates Token</div>
              <div className='text-xs text-muted-foreground leading-tight'>Science for Humanity</div>
            </div>
          </div>
          <nav className='hidden md:flex items-center gap-6'>
            <NavLink href='#about'>About</NavLink>
            <NavLink href='#utility'>Utility</NavLink>
            <NavLink href='#governance'>Governance</NavLink>
            <NavLink href='#research'>Research</NavLink>
            <NavLink href='#roadmap'>Roadmap</NavLink>
            <NavLink href='#faq'>FAQ</NavLink>
          </nav>
          <div className='flex items-center gap-2'>
            <a href='#cta'><Button className='rounded-2xl'>Get HPT</Button></a>
          </div>
        </Section>
      </header>

      <Section className='pt-14 md:pt-24'>
        <div className='grid md:grid-cols-2 gap-10 items-center'>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className='text-3xl md:text-5xl font-bold tracking-tight leading-tight'>Fund the Future of Medicine with <span className='text-emerald-600'>HPT</span></h1>
            <p className='mt-4 text-base md:text-lg text-muted-foreground'>Hippocrates Token (HPT) is a decentralized funding and governance layer for life-extending and cognition-preserving medical research. Join a global community backing open, transparent science.</p>
            <div className='mt-6 flex flex-col sm:flex-row gap-3'>
              <a href='#utility'><Button className='rounded-xl' variant='default'>Explore Utility</Button></a>
              <a href='#whitepaper'><Button className='rounded-xl' variant='secondary'>Read Litepaper</Button></a>
            </div>
            <div className='mt-6 flex items-center gap-3 text-sm text-muted-foreground'>
              <CheckCircle2 className='size-4' /> Audited contracts
              <CheckCircle2 className='size-4' /> Open science ethos
              <CheckCircle2 className='size-4' /> Transparent treasury
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className='relative'>
              <div className='absolute -inset-4 bg-emerald-600/20 blur-2xl rounded-3xl'></div>
              <Card className='relative rounded-2xl shadow-xl'>
                <CardContent className='p-0'>
                  <div className='aspect-[4/3] w-full rounded-2xl overflow-hidden'>
                    <svg viewBox='0 0 800 600' className='w-full h-full'>
                      <defs><radialGradient id='g1' cx='50%' cy='50%' r='70%'><stop offset='0%' stopOpacity='0.9' /><stop offset='100%' stopOpacity='0.2' /></radialGradient></defs>
                      <rect width='800' height='600' fill='url(#g1)'/>
                      <g opacity='0.9'>
                        <circle cx='150' cy='150' r='90' className='fill-emerald-600/30' />
                        <circle cx='650' cy='180' r='70' className='fill-emerald-600/20' />
                        <circle cx='420' cy='420' r='120' className='fill-emerald-600/25' />
                      </g>
                      <g>
                        <path d='M120,300 C200,160 300,160 380,300 C460,440 560,440 640,300' className='stroke-emerald-600' strokeWidth='4' fill='none' />
                        <path d='M640,300 c20,-40 40,-40 60,0' className='stroke-emerald-600' strokeWidth='4' fill='none' />
                      </g>
                      <text x='50%' y='88%' textAnchor='middle' className='fill-foreground' fontSize='28' fontWeight='700'>Hippocrates • Open, Human-Centered Science</text>
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section className='py-10 md:py-14'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-6 text-center'>
          {['Longevity', 'Cognition', 'Neuroscience', 'Open Science'].map((t) => (
            <div key={t} className='text-sm md:text-base text-muted-foreground bg-muted/40 rounded-xl py-3'>{t}</div>
          ))}
        </div>
      </Section>

      <Section id='about' className='py-10 md:py-16'>
        <div className='grid md:grid-cols-2 gap-8 items-start'>
          <div>
            <h2 className='text-2xl md:text-3xl font-bold tracking-tight'>Why HPT?</h2>
            <p className='mt-4 text-muted-foreground'>Traditional funding is slow and opaque. HPT channels global capital directly to peer-reviewed, milestone-driven research in longevity, memory preservation, and neural repair—backed by on-chain governance and transparent treasuries.</p>
            <div className='mt-6 grid sm:grid-cols-2 gap-4'>
              {[
                { icon: <Shield className='size-5' />, title: 'Transparent', desc: 'On-chain treasury and milestones.' },
                { icon: <Vote className='size-5' />, title: 'Democratic', desc: 'Tokenholder governance over grants.' },
                { icon: <Network className='size-5' />, title: 'Collaborative', desc: 'Labs, reviewers, validators united.' },
                { icon: <Landmark className='size-5' />, title: 'Compliant-first', desc: 'KYC/AML pathways for partners.' },
              ].map((f) => (
                <Card key={f.title} className='rounded-2xl'>
                  <CardHeader className='pb-2 flex flex-row items-center gap-3'>
                    <div className='p-2 rounded-xl bg-emerald-600/10 text-emerald-700'>{f.icon}</div>
                    <CardTitle className='text-base'>{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent className='pt-0 text-sm text-muted-foreground'>{f.desc}</CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div className='grid gap-4'>
            <Card className='rounded-2xl'><CardHeader><CardTitle>Mission</CardTitle></CardHeader><CardContent className='text-sm text-muted-foreground'>Unite technology and human compassion to accelerate medical breakthroughs, ensuring results are shared openly for humanity.</CardContent></Card>
            <Card className='rounded-2xl'><CardHeader><CardTitle>Ethos</CardTitle></CardHeader><CardContent className='text-sm text-muted-foreground'>Open science, verifiable impact, milestone-based disbursements, and reproducible results.</CardContent></Card>
          </div>
        </div>
      </Section>

      <Section id='utility' className='py-10 md:py-16'>
        <h2 className='text-2xl md:text-3xl font-bold tracking-tight text-center'>What can HPT do?</h2>
        <p className='mt-3 text-center text-muted-foreground max-w-2xl mx-auto'>HPT powers research funding, governance, and incentives across the ecosystem—from labs to data contributors and independent reviewers.</p>
        <div className='mt-8 grid md:grid-cols-3 gap-5'>
          {[
            { icon: <FlaskConical className='size-5' />, title: 'Research Grants', desc: 'Back rigorously vetted longevity, cognition, and neurorepair projects.' },
            { icon: <Users className='size-5' />, title: 'Governance Voting', desc: 'Steer priorities, approve grants, and set treasury policy.' },
            { icon: <Microscope className='size-5' />, title: 'Open-Science Rewards', desc: 'Incentivize data sharing, replication, and peer review.' },
          ].map((u) => (
            <Card key={u.title} className='rounded-2xl h-full'>
              <CardHeader className='pb-2 flex flex-row items-center gap-3'>
                <div className='p-2 rounded-xl bg-emerald-600/10 text-emerald-700'>{u.icon}</div>
                <CardTitle className='text-lg'>{u.title}</CardTitle>
              </CardHeader>
              <CardContent className='pt-0 text-sm text-muted-foreground'>{u.desc}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id='governance' className='py-10 md:py-16'>
        <div className='grid md:grid-cols-2 gap-8 items-center'>
          <div>
            <h2 className='text-2xl md:text-3xl font-bold tracking-tight'>On-chain Governance</h2>
            <p className='mt-3 text-muted-foreground'>Tokenholders submit proposals, debate in public forums, and vote on-chain. Funds unlock upon milestone verification by independent validators.</p>
            <ul className='mt-4 space-y-2 text-sm text-muted-foreground list-disc pl-5'>
              <li>Quadratic voting for community grants</li>
              <li>Multi-sig guarded treasury with time locks</li>
              <li>Reputation badges for reviewers and labs</li>
            </ul>
            <div className='mt-5 flex gap-3'>
              <Button className='rounded-xl'><Vote className='mr-2 size-4'/>View Proposals</Button>
              <Button className='rounded-xl' variant='secondary'><BookOpen className='mr-2 size-4'/>Governance Guide</Button>
            </div>
          </div>
          <Card className='rounded-2xl'><CardHeader><CardTitle>Treasury Snapshot</CardTitle></CardHeader><CardContent className='text-sm text-muted-foreground'>Treasury address and real-time analytics can be embedded here (Dune/Snapshot). For demo purposes, this is a static placeholder.</CardContent></Card>
        </div>
      </Section>

      <Section id='research' className='py-10 md:py-16'>
        <h2 className='text-2xl md:text-3xl font-bold tracking-tight text-center'>Research We Champion</h2>
        <div className='mt-8 grid md:grid-cols-3 gap-5'>
          {[
            { title: 'Longevity & Senescence', desc: 'Cellular aging, senolytics, metabolic pathways, and biomarkers to extend healthspan.', icon: <HeartPulse className='size-5'/> },
            { title: 'Memory & Cognition', desc: 'Neural plasticity, memory consolidation, and neurodegenerative disease mitigation.', icon: <BrainIcon/> },
            { title: 'Neural Repair', desc: 'Axon regeneration, neuroinflammation modulation, and brain–computer interfaces.', icon: <Microscope className='size-5'/> },
          ].map((i) => (
            <Card key={i.title} className='rounded-2xl h-full'>
              <CardHeader className='pb-2 flex flex-row items-center gap-3'>
                <div className='p-2 rounded-xl bg-emerald-600/10 text-emerald-700'>{i.icon}</div>
                <CardTitle className='text-lg'>{i.title}</CardTitle>
              </CardHeader>
              <CardContent className='pt-0 text-sm text-muted-foreground'>{i.desc}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id='roadmap' className='py-10 md:py-16'>
        <h2 className='text-2xl md:text-3xl font-bold tracking-tight text-center'>Roadmap</h2>
        <div className='mt-8 grid md:grid-cols-4 gap-5'>
          {[
            { phase: 'Q4 2025', title: 'Genesis', pts: ['Token deploy & audit', 'Advisory board setup', 'First research RFP'] },
            { phase: 'Q1 2026', title: 'Grants v1', pts: ['Milestone framework', 'Reviewer network', 'First 3 grants funded'] },
            { phase: 'Q2 2026', title: 'Scale', pts: ['Treasury dashboards', 'Quadratic grants', 'Partnership labs'] },
            { phase: 'Q3 2026', title: 'Impact', pts: ['Replication bounties', 'Open data portals', 'Annual impact report'] },
          ].map((r) => (
            <Card key={r.phase} className='rounded-2xl h-full'>
              <CardHeader className='pb-2'><CardTitle className='text-base'>{r.phase} — {r.title}</CardTitle></CardHeader>
              <CardContent className='pt-0'><ul className='text-sm text-muted-foreground space-y-2 list-disc pl-5'>{r.pts.map((p) => <li key={p}>{p}</li>)}</ul></CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id='cta' className='py-10 md:py-16'>
        <div className='grid md:grid-cols-2 gap-8 items-center'>
          <div>
            <h2 className='text-2xl md:text-3xl font-bold tracking-tight'>Get HPT & Join the Movement</h2>
            <p className='mt-3 text-muted-foreground'>Acquire HPT on supported DEXs or participate in research grants through our portal.</p>
            <div className='mt-5 flex flex-wrap gap-3'>
              <Button className='rounded-xl'><Rocket className='mr-2 size-4'/>Launch App</Button>
              <Button className='rounded-xl' variant='secondary'><Globe2 className='mr-2 size-4'/>DEX Listing</Button>
            </div>
            <p className='mt-3 text-xs text-muted-foreground'>Disclaimer: Nothing here is investment advice. Research participation may be subject to your local laws and eligibility requirements.</p>
          </div>
          <Card className='rounded-2xl'>
            <CardHeader><CardTitle>Subscribe for Updates</CardTitle></CardHeader>
            <CardContent>
              <div className='flex gap-2'>
                <Input placeholder='you@example.com' className='rounded-xl'/>
                <Button className='rounded-xl'>Subscribe</Button>
              </div>
              <div className='text-xs text-muted-foreground mt-2'>We’ll send major milestones and grant calls. No spam.</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section id='faq' className='py-10 md:py-16'>
        <h2 className='text-2xl md:text-3xl font-bold tracking-tight text-center'>FAQ</h2>
        <div className='mt-8 grid md:grid-cols-2 gap-5'>
          {[
            { q: 'What chain is HPT on?', a: 'HPT launches as an ERC-20 with bridges to EVM-compatible networks; contracts are open-source and auditable.' },
            { q: 'How are grants selected?', a: 'Community proposals with expert review. Funding is milestone-based with on-chain approvals and third-party validation.' },
            { q: 'Is this a security?', a: 'We design with a compliance-first approach and jurisdictional reviews. Participation may require KYC/AML for certain grants.' },
            { q: 'How do I contribute beyond funding?', a: 'Join as a reviewer, data contributor, or replication lab to earn HPT incentives.' },
          ].map((f) => (
            <Card key={f.q} className='rounded-2xl'>
              <CardHeader className='pb-2'><CardTitle className='text-base'>{f.q}</CardTitle></CardHeader>
              <CardContent className='pt-0 text-sm text-muted-foreground'>{f.a}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <footer className='border-t border-border/50 mt-10'>
        <Section className='py-8 flex flex-col md:flex-row items-center justify-between gap-4'>
          <div className='text-sm text-muted-foreground'>© {new Date().getFullYear()} Hippocrates Token. All rights reserved.</div>
          <div className='flex items-center gap-4 text-muted-foreground'>
            <a href='#' className='hover:text-foreground flex items-center gap-1 text-sm'><Twitter className='size-4'/>Twitter</a>
            <a href='#' className='hover:text-foreground flex items-center gap-1 text-sm'><Mail className='size-4'/>Contact</a>
          </div>
        </Section>
      </footer>
    </div>
  )
}

function BrainIcon() {
  return (
    <svg viewBox='0 0 24 24' className='size-5' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
      <path d='M8 4a3 3 0 0 0-3 3v1a3 3 0 0 0 0 6v1a3 3 0 0 0 3 3' />
      <path d='M16 4a3 3 0 0 1 3 3v1a3 3 0 0 1 0 6v1a3 3 0 0 1-3 3' />
      <path d='M8 7a3 3 0 1 1 0 6M16 7a3 3 0 1 0 0 6' />
    </svg>
  )
}
