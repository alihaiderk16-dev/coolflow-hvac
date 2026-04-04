import { Wind, Flame, Phone, Wrench } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const services = [
  {
    icon: Wind,
    title: 'AC Installation',
    description: "New units sized and installed for Phoenix heat. We'll recommend the right capacity so you're never overpaying on energy bills.",
    image: '/ac pic.jpg',
    position: 'object-center',
    contain: false,
  },
  {
    icon: Flame,
    title: 'Heating Repair',
    description: 'Fast fixes before the cold hits hard. Furnaces, heat pumps, and all heating systems serviced by certified technicians.',
    image: '/heating repair.png',
    position: 'object-center',
    contain: false,
  },
  {
    icon: Wrench,
    title: 'Duct Cleaning',
    description: 'Cleaner air, lower bills, better airflow. Improve indoor air quality and system efficiency in one appointment.',
    image: '/Duct cleaning.jpg',
    position: 'object-center',
    contain: false,
  },
  {
    icon: Phone,
    title: 'Emergency Callouts',
    description: '24/7 availability. We show up when it counts. Nights, weekends, holidays. Average on-site time: 2 hours.',
    image: '/emergency service.png',
    position: 'object-center',
    contain: true,
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-[#F8F9FA] py-24 md:py-16 sm:py-12">
      <div className="max-w-5xl mx-auto px-6">

        <AnimatedSection delay={0} className="text-center mb-16">
          <Badge variant="orange">What We Do</Badge>
          <h2 className="font-extrabold text-[#1B2A4A] text-3xl md:text-4xl mt-3 mb-4">
            What We Fix, Install &amp; Maintain
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
            Everything your home's comfort system needs. Under one roof, one call.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <AnimatedSection
                key={service.title}
                delay={i * 100}
                direction={i % 2 === 0 ? 'left' : 'right'}
                distance={50}
              >
                <Card variant="glass-light" padding="none" className="h-full overflow-hidden">
                  {/* Card Image */}
                  <div className={`w-full h-56 overflow-hidden ${service.contain ? 'bg-black' : ''}`}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className={`w-full h-full ${service.contain ? 'object-contain' : 'object-cover'} ${service.position}`}
                    />
                  </div>
                  {/* Card Content */}
                  <div className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-[#FF6B2B]/10 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 stroke-[#FF6B2B]" strokeWidth={2} />
                    </div>
                    <h3 className="font-bold text-[#1B2A4A] text-lg mb-2">{service.title}</h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">{service.description}</p>
                  </div>
                </Card>
              </AnimatedSection>
            )
          })}
        </div>

      </div>
    </section>
  )
}