import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-amber-600 fill-amber-600" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white">Sukhakarta NGO</span>
                <span className="text-xs">Protecting & Caring</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Dedicated to the rescue, treatment, and welfare of Indian cows through compassionate care and community support.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-500 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('work')} className="hover:text-amber-500 transition-colors">
                  Our Work
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('volunteer')} className="hover:text-amber-500 transition-colors">
                  Volunteer
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-amber-500 transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-amber-500" />
                <span>Phaltan, Maharashtra 415523</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-amber-500" />
                <span>+91 73851 77257</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-amber-500" />
                <span>contact@sukhakaratango.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm">
              Stay connected with our rescue stories and impact updates.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>© 2023 Sukhakarta NGO. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <button className="hover:text-amber-500 transition-colors">Privacy Policy</button>
              <button className="hover:text-amber-500 transition-colors">Terms of Service</button>
              <button className="hover:text-amber-500 transition-colors">NGO Registration</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
