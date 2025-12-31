import { Heart, Shield, Eye, IndianRupee, Smartphone, Building2, QrCode } from 'lucide-react';

export default function Donate() {
  const donationImpacts = [
    {
      amount: '500',
      impact: 'Feeds 10 cows for one day with nutritious food and clean water',
    },
    {
      amount: '1,000',
      impact: 'Provides basic medical treatment and wound care for one injured cow',
    },
    {
      amount: '2,500',
      impact: 'Covers emergency rescue operation including transport and initial care',
    },
    {
      amount: '5,000',
      impact: 'Supports complete treatment cycle for a seriously injured cow',
    },
    {
      amount: '10,000',
      impact: 'Funds one week of temporary shelter care with round-the-clock monitoring',
    },
    {
      amount: '25,000',
      impact: 'Enables purchase of emergency rescue equipment and medical supplies',
    },
  ];

  const trustReasons = [
    {
      icon: Shield,
      title: 'Registered NGO',
      description: 'Legally registered under Section 80G with tax exemption benefits for donors.',
    },
    {
      icon: Eye,
      title: 'Full Transparency',
      description: 'Regular updates on fund utilization with detailed reports and receipts.',
    },
    {
      icon: Heart,
      title: '100% Direct Impact',
      description: 'Every rupee goes directly to cow welfare with no administrative overhead.',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-amber-50 to-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Make a Difference Today</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Your generosity directly saves lives. Every contribution helps us rescue, treat, and care for cows in need.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Donation Impact
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See exactly how your contribution makes a tangible difference in a cow's life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {donationImpacts.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-amber-50 border-2 border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <IndianRupee className="h-6 w-6 text-green-600" />
                  <span className="text-2xl font-bold text-gray-900">{item.amount}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Donate Now
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Smartphone className="h-6 w-6 text-green-600" />
                  <span>UPI Payment</span>
                </h3>
                <div className="bg-green-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-3">Scan the QR code or use our UPI ID:</p>
                  <div className="bg-white rounded-lg p-4 inline-block">
                    <div className="bg-gray-200 w-48 h-48 rounded flex items-center justify-center">
                      <QrCode className="h-24 w-24 text-gray-500" />
                    </div>
                  </div>
                  <p className="mt-4 font-mono text-lg text-gray-900">gausevatrust@upi</p>
                  <p className="text-sm text-gray-600 mt-2">Scan with any UPI app (Google Pay, PhonePe, Paytm, etc.)</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Building2 className="h-6 w-6 text-green-600" />
                  <span>Bank Transfer / NEFT / RTGS</span>
                </h3>
                <div className="bg-green-50 rounded-lg p-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Account Name</p>
                      <p className="font-medium text-gray-900">Sukhakarta NGO</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Account Number</p>
                      <p className="font-mono font-medium text-gray-900">1234567890123456</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">IFSC Code</p>
                      <p className="font-mono font-medium text-gray-900">SBIN0001234</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Bank Name</p>
                      <p className="font-medium text-gray-900">State Bank of India</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-600 mb-1">Branch</p>
                      <p className="font-medium text-gray-900">Mumbai Main Branch</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-amber-600" />
                  <span>After Donating</span>
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Please send your transaction details (screenshot or reference number) along with your name and PAN card (for 80G certificate) to our WhatsApp number or email. You will receive a donation receipt within 48 hours.
                </p>
                <div className="mt-4 space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">WhatsApp:</span> +91 98765 43210
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Email:</span> donations@gausevatrust.org
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Donate to Us?</h2>
            <p className="text-lg text-gray-600">
              Your trust is sacred to us. Here's our commitment to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {trustReasons.map((reason, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <reason.icon className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Tax Benefits</h2>
          <p className="text-lg text-green-100 leading-relaxed mb-6">
            Sukhakarta NGO is registered under Section 80G of the Income Tax Act. Your donations are eligible for 50% tax exemption. You will receive a valid donation receipt for tax filing purposes.
          </p>
          <div className="bg-green-800 rounded-lg p-6 inline-block">
            <p className="text-sm text-green-200 mb-1">Registration Number</p>
            <p className="text-xl font-mono">80G/2018/MUMBAI/12345</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Every Contribution Counts
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Whether it's ₹100 or ₹10,000, every donation directly helps us save lives. Your generosity gives hope to animals who have no voice of their own. Together, we can create a more compassionate world.
          </p>
          <div className="bg-white rounded-lg p-8 shadow-md">
            <p className="text-gray-600 mb-4">Questions about donations?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919876543210"
                className="bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition-colors"
              >
                Call Us: +91 98765 43210
              </a>
              <a
                href="mailto:donations@gausevatrust.org"
                className="bg-amber-600 text-white px-6 py-3 rounded-full font-medium hover:bg-amber-700 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
