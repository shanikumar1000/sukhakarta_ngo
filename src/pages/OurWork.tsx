import { Heart, Stethoscope, Truck, Home, Megaphone, Clock, CheckCircle } from 'lucide-react';

export default function OurWork() {
  const workAreas = [
    {
      icon: Heart,
      title: 'Daily Feeding Programs',
      description: 'We operate regular feeding stations across multiple locations where street cows can access nutritious food and clean water.',
      details: [
        'Over 200 cows fed daily across 15 feeding points',
        'Nutritious mix of green fodder, grains, and essential minerals',
        'Fresh water supply maintained throughout the day',
        'Special diet plans for pregnant and elderly cows',
      ],
      image: 'from-green-200 to-green-300',
    },
    {
      icon: Stethoscope,
      title: 'Medical Treatment & Veterinary Care',
      description: 'Professional veterinary treatment for injured, sick, and suffering cows with qualified doctors and proper facilities.',
      details: [
        'Emergency medical response within 1-2 hours',
        'Partnership with 12 veterinary clinics',
        'Treatment for wounds, fractures, infections, and chronic conditions',
        'Post-treatment monitoring and medication',
      ],
      image: 'from-blue-200 to-blue-300',
    },
    {
      icon: Truck,
      title: 'Emergency Rescue Operations',
      description: 'Quick response team for cows in accidents, dangerous situations, or urgent medical emergencies.',
      details: [
        '24/7 emergency helpline for immediate assistance',
        'Trained rescue team with proper equipment',
        'Coordination with traffic police and municipal authorities',
        'Safe transport to treatment facilities',
      ],
      image: 'from-red-200 to-red-300',
    },
    {
      icon: Home,
      title: 'Temporary Care & Recovery',
      description: 'Safe spaces where rescued cows can recover from injuries and trauma before returning to safe environments.',
      details: [
        'Network of temporary shelter facilities',
        'Clean, comfortable recovery spaces',
        'Round-the-clock monitoring during critical recovery',
        'Rehabilitation support for long-term cases',
      ],
      image: 'from-amber-200 to-amber-300',
    },
    {
      icon: Megaphone,
      title: 'Awareness & Community Engagement',
      description: 'Educational programs and campaigns to build a more compassionate community and prevent animal suffering.',
      details: [
        'School awareness programs reaching 5,000+ students',
        'Community workshops on responsible animal care',
        'Social media campaigns for wider reach',
        'Collaboration with local organizations and authorities',
      ],
      image: 'from-purple-200 to-purple-300',
    },
  ];

  const process = [
    {
      step: '1',
      title: 'Emergency Call',
      description: 'Someone reports a cow in distress through our helpline or social media.',
    },
    {
      step: '2',
      title: 'Quick Assessment',
      description: 'Our team evaluates the situation and urgency level.',
    },
    {
      step: '3',
      title: 'Immediate Response',
      description: 'Rescue team dispatched with necessary equipment and supplies.',
    },
    {
      step: '4',
      title: 'On-Site Care',
      description: 'Emergency first aid provided at the location if needed.',
    },
    {
      step: '5',
      title: 'Safe Transport',
      description: 'Animal carefully transported to veterinary facility.',
    },
    {
      step: '6',
      title: 'Treatment',
      description: 'Comprehensive medical examination and treatment by veterinarian.',
    },
    {
      step: '7',
      title: 'Recovery',
      description: 'Temporary shelter care during healing process.',
    },
    {
      step: '8',
      title: 'Follow-up',
      description: 'Continued monitoring and safe release or permanent placement.',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-green-50 to-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Work</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            A comprehensive approach to cow welfare through rescue, treatment, care, and community engagement.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {workAreas.map((area, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center">
                      <area.icon className="h-6 w-6 text-green-700" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{area.title}</h2>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6">{area.description}</p>
                  <ul className="space-y-3">
                    {area.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <div
                    className={`aspect-video bg-gradient-to-br ${area.image} rounded-lg flex items-center justify-center shadow-md`}
                  >
                    <area.icon className="h-24 w-24 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Rescue Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From emergency call to recovery, here's how we ensure every cow gets the care they need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm relative">
                <div className="bg-amber-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <div className="w-6 h-0.5 bg-amber-300"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-green-50 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Real Impact, Real Lives Saved
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Every number represents a life we've touched, a suffering we've alleviated, and a community member we've engaged in our mission of compassion.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-3xl font-bold text-green-600 mb-1">2,500+</div>
                    <div className="text-sm text-gray-600">Cows Rescued</div>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-3xl font-bold text-green-600 mb-1">8,000+</div>
                    <div className="text-sm text-gray-600">Treatments</div>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-3xl font-bold text-green-600 mb-1">150+</div>
                    <div className="text-sm text-gray-600">Volunteers</div>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-3xl font-bold text-green-600 mb-1">50,000+</div>
                    <div className="text-sm text-gray-600">Meals Served</div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-300 to-amber-300 rounded-lg aspect-square flex items-center justify-center">
                <Heart className="h-32 w-32 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Clock className="h-16 w-16 text-amber-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Emergency? We're Here 24/7</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            If you see a cow in distress, injured, or in need of immediate help, call our emergency helpline. Every minute matters in saving a life.
          </p>
          <div className="bg-white rounded-lg p-8 shadow-md inline-block">
            <p className="text-gray-600 mb-2">Emergency Helpline</p>
            <p className="text-3xl font-bold text-green-600">+91 98765 43210</p>
          </div>
        </div>
      </section>
    </div>
  );
}
