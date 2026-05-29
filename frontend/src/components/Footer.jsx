import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-brand-900 text-brand-50 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-white tracking-tight">ShopSphere</h2>
            <p className="text-brand-200 mb-6 leading-relaxed">
              Shop everything, delivered fast. Your ultimate destination for modern shopping with premium quality products.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-brand-700 transition-colors shadow-sm">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-brand-700 transition-colors shadow-sm">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-brand-700 transition-colors shadow-sm">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-brand-200 hover:text-accent-500 transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-brand-200 hover:text-accent-500 transition-colors">Shop</Link></li>
              <li><Link to="/about" className="text-brand-200 hover:text-accent-500 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-brand-200 hover:text-accent-500 transition-colors">Contact</Link></li>
              <li><Link to="/faq" className="text-brand-200 hover:text-accent-500 transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Categories</h3>
            <ul className="space-y-4">
              <li><Link to="/shop?category=Electronics" className="text-brand-200 hover:text-accent-500 transition-colors">Electronics</Link></li>
              <li><Link to="/shop?category=Fashion" className="text-brand-200 hover:text-accent-500 transition-colors">Fashion</Link></li>
              <li><Link to="/shop?category=Home" className="text-brand-200 hover:text-accent-500 transition-colors">Home & Living</Link></li>
              <li><Link to="/shop?category=Sports" className="text-brand-200 hover:text-accent-500 transition-colors">Sports & Outdoors</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-accent-500 mt-1 flex-shrink-0" />
                <span className="text-brand-200">123 Commerce St, Shopping City, NY 10012, USA</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-3 text-accent-500 flex-shrink-0" />
                <span className="text-brand-200">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-3 text-accent-500 flex-shrink-0" />
                <span className="text-brand-200">support@shopsphere.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-brand-300 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ShopSphere. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link to="/privacy" className="text-brand-300 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-brand-300 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
