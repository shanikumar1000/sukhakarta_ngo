import { Heart, Target, Eye, Users, Leaf, TrendingUp } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Compassion First',
      description: 'Every decision we make prioritizes the wellbeing and dignity of the animals in our care.',
    },
    {
      icon: Leaf,
      title: 'Non-Violence',
      description: 'We practice and promote ahimsa (non-violence) in all our actions and interactions.',
    },
    {
      icon: Users,
      title: 'Community Partnership',
      description: 'Working together with local communities to create lasting positive change.',
    },
    {
      icon: Eye,
      title: 'Complete Transparency',
      description: 'Open communication about our operations, finances, and impact with all stakeholders.',
    },
  ];

  const team = [
    {
      name: 'Sham Pawar',
      role: 'Founder & Director',
      description: 'Veterinarian with 20 years of experience, dedicated to animal welfare and community service.',
    },
    {
      name: 'Tanuj Sartape',
      role: 'Operations Head',
      description: 'Manages daily rescue operations and coordinates with volunteers across the region.',
    },
    {
      name: 'Vikram Singh',
      role: 'Veterinary Lead',
      description: 'Oversees medical treatment protocols and emergency response procedures.',
    },
    {
      name: 'Meera Joshi',
      role: 'Community Outreach',
      description: 'Leads awareness campaigns and builds partnerships with local organizations.',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-green-50 to-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Sukhakarta NGO</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Committed to the rescue, care, and protection of India's cows through compassionate action and community engagement.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Sukhakarta NGO was founded in 2018 by Dr. Ramesh Verma, a veterinarian who witnessed the growing plight of street cows in urban areas. What began as a small initiative to treat injured cows in his neighborhood has grown into a comprehensive welfare organization serving multiple cities.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              We saw countless cows suffering from neglect, accidents, and abandonment. Cows that once served families faithfully were left to fend for themselves on dangerous streets. We knew something had to be done, and we decided to act.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Today, our network of volunteers and veterinary professionals responds to emergency calls, provides regular feeding programs, conducts medical camps, and educates communities about responsible animal care. While we don't operate a permanent gaushala, we have established partnerships with temporary care facilities where rescued cows can recover safely.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <Target className="h-8 w-8 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To provide immediate rescue, comprehensive medical care, and sustained support for street cows in distress while building a compassionate community that values and protects all living beings.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <Eye className="h-8 w-8 text-amber-600" />
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                A society where every cow lives with dignity, receives proper care, and is valued not for what they produce but for their inherent worth as sentient beings deserving of compassion and protection.
              </p>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide every action we take and every decision we make.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Approach</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Immediate Response</h3>
              <p>
                When we receive a call about a cow in distress, our trained rescue team responds quickly. We assess the situation, provide emergency first aid if needed, and transport the animal to our veterinary partners for comprehensive treatment.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Holistic Care</h3>
              <p>
                Beyond emergency treatment, we ensure proper nutrition, wound care, and recovery time in safe temporary facilities. We work with local communities to identify caregivers and safe spaces for rehabilitated cows.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Prevention Through Education</h3>
              <p>
                We conduct awareness programs in schools, communities, and with municipal authorities to prevent abandonment and promote responsible animal stewardship. Education creates lasting change.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No Religious Agenda</h3>
              <p>
                While cows hold cultural significance in India, our work is purely humanitarian and ethical. We serve all animals in need regardless of breed or background, guided solely by compassion and the principle of reducing suffering.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Future Goals</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              As we grow, we're working toward even greater impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Permanent Shelter Facility</h3>
              <p className="text-gray-700 leading-relaxed">
                We're raising funds to establish our own gaushala where rescued cows can live permanently in comfort and safety, with round-the-clock veterinary care.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Mobile Veterinary Units</h3>
              <p className="text-gray-700 leading-relaxed">
                Expanding our reach with fully equipped mobile clinics to provide on-site treatment and reduce transport stress for injured animals.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Regional Expansion</h3>
              <p className="text-gray-700 leading-relaxed">
                Establishing volunteer networks and partnerships in more cities to extend our rescue and care services across India.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community Training Programs</h3>
              <p className="text-gray-700 leading-relaxed">
                Training local volunteers in basic animal first aid and rescue techniques to enable faster community-level response.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-lg text-gray-600">
              Dedicated professionals working together for a compassionate cause.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-br from-green-200 to-amber-200 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-16 w-16 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-amber-600 text-sm font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
