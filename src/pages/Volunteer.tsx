import { Users, Heart, Megaphone, Smartphone, Clock, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function Volunteer() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    interest: '',
    availability: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        city: '',
        interest: '',
        availability: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const volunteerTypes = [
    {
      icon: Users,
      title: 'On-Ground Support',
      description: 'Join our rescue operations and help with feeding programs.',
      activities: [
        'Assist in rescue operations',
        'Help with daily feeding rounds',
        'Support at temporary care facilities',
        'Transport assistance for emergency cases',
      ],
    },
    {
      icon: Megaphone,
      title: 'Awareness Campaigns',
      description: 'Spread the message and educate communities.',
      activities: [
        'Conduct school awareness programs',
        'Organize community workshops',
        'Distribute educational materials',
        'Speak at local events',
      ],
    },
    {
      icon: Smartphone,
      title: 'Digital Support',
      description: 'Help us reach more people through digital platforms.',
      activities: [
        'Manage social media accounts',
        'Create content and graphics',
        'Handle emergency call coordination',
        'Maintain donor database',
      ],
    },
  ];

  const benefits = [
    'Make a real difference in animal lives',
    'Gain hands-on experience in animal welfare',
    'Connect with like-minded compassionate people',
    'Flexible volunteering schedules',
    'Training and guidance provided',
    'Volunteer certificate after 3 months',
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-green-50 to-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Volunteer With Us</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Join our community of passionate volunteers making a real difference in the lives of cows in need.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ways to Volunteer
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose how you'd like to contribute based on your skills and availability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {volunteerTypes.map((type, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <type.icon className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{type.description}</p>
                <ul className="space-y-2">
                  {type.activities.map((activity, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
              Volunteer Registration
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Fill out this form and we'll get in touch with you soon.
            </p>

            {submitted ? (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-700">
                  Your volunteer registration has been received. We'll contact you within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Your city"
                  />
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-2">
                    Area of Interest *
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    required
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select an area</option>
                    <option value="on-ground">On-Ground Support</option>
                    <option value="awareness">Awareness Campaigns</option>
                    <option value="digital">Digital Support</option>
                    <option value="any">Any (I'm flexible)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-2">
                    Availability *
                  </label>
                  <select
                    id="availability"
                    name="availability"
                    required
                    value={formData.availability}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select your availability</option>
                    <option value="weekdays">Weekdays</option>
                    <option value="weekends">Weekends Only</option>
                    <option value="flexible">Flexible</option>
                    <option value="occasional">Occasional Events</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Tell us about yourself (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Share any relevant experience or why you want to volunteer..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Volunteer With Us?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg p-8 shadow-md">
            <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              What to Expect Next
            </h2>
            <div className="space-y-4 text-gray-700">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-green-700 font-bold">
                  1
                </div>
                <p>
                  <strong>Initial Contact:</strong> We'll reach out within 48 hours to discuss your interests and availability.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-green-700 font-bold">
                  2
                </div>
                <p>
                  <strong>Orientation:</strong> Attend a brief orientation session to learn about our work and processes.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-green-700 font-bold">
                  3
                </div>
                <p>
                  <strong>Start Volunteering:</strong> Begin contributing based on your chosen area and schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Have Questions?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Want to know more about volunteering before applying? Feel free to reach out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919876543210"
              className="bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition-colors"
            >
              Call: +91 98765 43210
            </a>
            <a
              href="mailto:volunteer@gausevatrust.org"
              className="bg-amber-600 text-white px-6 py-3 rounded-full font-medium hover:bg-amber-700 transition-colors"
            >
              Email: volunteer@gausevatrust.org
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
