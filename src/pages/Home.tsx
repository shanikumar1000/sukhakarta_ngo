import { Heart, Stethoscope, Truck, Home as HomeIcon, Megaphone, ArrowRight, Shield, FileText, Eye, Users, TrendingUp } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const services = [
    {
      icon: Heart,
      title: 'Feeding Cows',
      description: 'Providing nutritious food and water to street cows daily, ensuring they receive proper nourishment.',
    },
    {
      icon: Stethoscope,
      title: 'Medical Treatment',
      description: 'Immediate veterinary care for injured and sick cows with qualified veterinarians and proper medication.',
    },
    {
      icon: Truck,
      title: 'Rescue Operations',
      description: 'Quick response to emergency calls for cows in distress, accidents, or dangerous situations.',
    },
    {
      icon: HomeIcon,
      title: 'Temporary Care',
      description: 'Safe temporary shelter and recovery space for rescued cows until they can return to safe environments.',
    },
    {
      icon: Megaphone,
      title: 'Awareness & Support',
      description: 'Community education programs and campaigns to promote compassion and responsible care for cows.',
    },
  ];

  const impacts = [
    { number: '2,500+', label: 'Cows Rescued' },
    { number: '8,000+', label: 'Medical Treatments' },
    { number: '150+', label: 'Active Volunteers' },
    { number: '50,000+', label: 'Meals Served' },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      text: 'I called them when I saw an injured cow on the highway. They arrived within 30 minutes and provided immediate care. Truly dedicated people.',
    },
    {
      name: 'Priya Sharma',
      location: 'Pune',
      text: 'Being a volunteer here has been the most fulfilling experience. The team is professional and genuinely cares for every animal.',
    },
    {
      name: 'Amit Patel',
      location: 'Ahmedabad',
      text: 'Their transparency in showing how donations are used gives me confidence. I donate monthly and see the real impact it creates.',
    },
  ];

  return (
    <div>
      <section className="relative bg-gradient-to-br from-green-50 via-white to-amber-50 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Protecting and Caring for India's Sacred Cows
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              We rescue, treat, and care for street cows in distress. Every life matters, and every act of compassion creates a ripple of positive change in our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('donate')}
                className="bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-amber-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Donate Now
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-white text-amber-600 border-2 border-amber-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-amber-50 transition-all"
              >
                Report Injured Cow
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We Do</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive approach ensures every cow receives the care and protection they deserve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <service.icon className="h-7 w-7 text-green-700" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why This Matters
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Thousands of cows roam our streets without proper care, facing hunger, injury, and neglect. Many are abandoned after they stop producing milk or become too old to work.
                </p>
                <p>
                  These gentle beings suffer from road accidents, untreated wounds, malnutrition, and harsh weather conditions. Without intervention, their suffering continues silently.
                </p>
                <p>
                  We believe every life deserves dignity and compassion. Our work is not just about animal welfare; it's about building a more compassionate society where we take responsibility for those who cannot speak for themselves.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="aspect-video bg-gradient-to-br from-green-200 to-amber-200 rounded-lg flex items-center justify-center">
                <Heart className="h-24 w-24 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-lg text-green-100">
              Real numbers that reflect real lives saved and transformed.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impacts.map((impact, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">
                  {impact.number}
                </div>
                <div className="text-lg text-green-100">{impact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How You Can Help
            </h2>
            <p className="text-lg text-gray-600">
              Every contribution makes a meaningful difference in a cow's life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-8 text-center">
              <Heart className="h-12 w-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Make a Donation</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Your financial support helps us provide food, medical care, and emergency rescue operations.
              </p>
              <button
                onClick={() => onNavigate('donate')}
                className="text-amber-600 font-medium flex items-center justify-center space-x-2 mx-auto hover:text-amber-700"
              >
                <span>Donate Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center">
              <Users className="h-12 w-12 text-green-700 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Volunteer With Us</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Join our team of dedicated volunteers and contribute your time and skills to our mission.
              </p>
              <button
                onClick={() => onNavigate('volunteer')}
                className="text-green-700 font-medium flex items-center justify-center space-x-2 mx-auto hover:text-green-800"
              >
                <span>Join Us</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8 text-center">
              <Truck className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Report an Emergency</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                See a cow in distress? Call our emergency helpline for immediate assistance.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="text-red-600 font-medium flex items-center justify-center space-x-2 mx-auto hover:text-red-700"
              >
                <span>Get Help</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Transparency & Trust
            </h2>
            <p className="text-lg text-gray-600">
              We believe in complete transparency and ethical operations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm text-center">
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Registered NGO</h3>
              <p className="text-gray-600 text-sm">
                Legally registered under Section 80G with proper documentation and certifications.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm text-center">
              <Eye className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Full Transparency</h3>
              <p className="text-gray-600 text-sm">
                Regular updates on fund utilization and detailed reports on all our rescue operations.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm text-center">
              <FileText className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ethical Commitment</h3>
              <p className="text-gray-600 text-sm">
                100% of donations go directly to cow welfare with complete accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Stories of Hope
            </h2>
            <p className="text-lg text-gray-600">
              Hear from those who have witnessed our work firsthand.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <p className="text-gray-700 italic mb-4 leading-relaxed">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
