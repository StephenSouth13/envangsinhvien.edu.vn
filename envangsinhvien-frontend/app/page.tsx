import React, { useState } from 'react';
import { Mail, MapPin, Phone, Menu, X, Briefcase, Target, BarChart2, CheckCircle, Linkedin, Twitter, Github } from 'lucide-react';

/*
 * --- Navbar Component ---
 * All components are in this single file.
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'Features', href: '#features' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Briefcase className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            <span className="ml-2 text-2xl font-bold text-gray-900 dark:text-white">
              CorpSite
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-left px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 mt-2"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

/*
 * --- Footer Component ---
 * All components are in this single file.
 */
const Footer = () => {
  const socialLinks = [
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Github, href: '#', name: 'GitHub' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
  ];

  const footerLinks = [
    { title: 'Solutions', links: ['Marketing', 'Analytics', 'Commerce', 'Insights'] },
    { title: 'Support', links: ['Pricing', 'Docs', 'Guides', 'API Status'] },
    { title: 'Company', links: ['About', 'Blog', 'Jobs', 'Partners'] },
  ];

  return (
    <footer className="bg-gray-800 dark:bg-gray-950 text-gray-300" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Logo and Social */}
          <div className="space-y-8 xl:col-span-1">
            <div className="flex-shrink-0 flex items-center">
              <Briefcase className="h-8 w-8 text-indigo-400" />
              <span className="ml-2 text-2xl font-bold text-white">
                CorpSite
              </span>
            </div>
            <p className="text-gray-400 text-base">
              Making business solutions accessible to everyone.
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-gray-400 hover:text-indigo-400 transition-colors duration-200">
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
                  {footerLinks[0].title}
                </h3>
                <ul role="list" className="mt-4 space-y-4">
                  {footerLinks[0].links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-base text-gray-400 hover:text-white transition-colors duration-200">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
                  {footerLinks[1].title}
                </h3>
                <ul role="list" className="mt-4 space-y-4">
                  {footerLinks[1].links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-base text-gray-400 hover:text-white transition-colors duration-200">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">
                  {footerLinks[2].title}
                </h3>
                <ul role="list" className="mt-4 space-y-4">
                  {footerLinks[2].links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-base text-gray-400 hover:text-white transition-colors duration-200">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 xl:text-center">
            &copy; {new Date().getFullYear()} CorpSite, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

/*
 * --- Hero Section ---
 */
const HeroSection = () => (
  <section id="home" className="bg-white dark:bg-gray-900">
    <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
          <span className="block">Innovative Solutions</span>
          <span className="block text-indigo-600 dark:text-indigo-400">for Modern Business</span>
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-500 dark:text-gray-300 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          We help businesses leverage cutting-edge technology to achieve their goals,
          drive growth, and stay ahead of the curve.
        </p>
        <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
          <div className="rounded-md shadow">
            <a
              href="#features"
              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10 transition-all duration-200"
            >
              Learn More
            </a>
          </div>
          <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
            <a
              href="#contact"
              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:text-indigo-400 dark:hover:bg-gray-700 md:py-4 md:text-lg md:px-10 transition-all duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/*
 * --- Features Section ---
 */
const FeaturesSection = () => {
  const features = [
    {
      name: 'Strategic Planning',
      description: 'Develop comprehensive strategies that align with your business objectives and drive long-term success.',
      icon: Target,
    },
    {
      name: 'Data Analytics',
      description: 'Turn raw data into actionable insights with our advanced analytics and visualization tools.',
      icon: BarChart2,
    },
    {
      name: 'Digital Transformation',
      description: 'Modernize your operations and customer experience with our end-to-end digital solutions.',
      icon: Briefcase,
    },
  ];

  return (
    <section id="features" className="py-12 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Everything you need to succeed
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-300 lg:mx-auto">
            Our platform provides a complete suite of tools to help you
            manage, analyze, and grow your business.
          </p>
        </div>

        <div className="mt-10">
          <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
            {features.map((feature) => (
              <div key={feature.name} className="relative p-6 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900 dark:text-white">{feature.name}</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-300">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

/*
 * --- About Section ---
 */
const AboutSection = () => (
  <section id="about" className="py-16 bg-white dark:bg-gray-900 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            About CorpSite
          </h2>
          <p className="mt-3 text-lg text-gray-500 dark:text-gray-300">
            We are a team of passionate professionals dedicated to building innovative
            solutions that empower businesses. Our mission is to democratize
            technology and make it accessible for companies of all sizes.
          </p>
          <dl className="mt-10 space-y-10">
            <div className="relative">
              <dt>
                <CheckCircle className="absolute h-6 w-6 text-green-500" aria-hidden="true" />
                <p className="ml-9 text-lg leading-6 font-medium text-gray-900 dark:text-white">Our Mission</p>
              </dt>
              <dd className="mt-2 ml-9 text-base text-gray-500 dark:text-gray-400">
                To provide powerful, user-friendly tools that drive growth and efficiency.
              </dd>
            </div>
            <div className="relative">
              <dt>
                <CheckCircle className="absolute h-6 w-6 text-green-500" aria-hidden="true" />
                <p className="ml-9 text-lg leading-6 font-medium text-gray-900 dark:text-white">Our Vision</p>
              </dt>
              <dd className="mt-2 ml-9 text-base text-gray-500 dark:text-gray-400">
                A world where every business can leverage technology to its full potential.
              </dd>
            </div>
          </dl>
        </div>
        <div className="mt-10 lg:mt-0" aria-hidden="true">
          <img
            className="relative mx-auto rounded-lg shadow-xl"
            width={490}
            height={490}
            src="https://placehold.co/490x490/6366f1/ffffff?text=Our+Team&font=inter"
            alt="Our team placeholder"
          />
        </div>
      </div>
    </div>
  </section>
);


/*
 * --- Contact Section ---
 */
const ContactSection = () => {
  return (
    <section id="contact" className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-300">
            We'd love to hear from you. Fill out the form below or reach out to us directly.
          </p>
        </div>
        <div className="mt-12 lg:grid lg:grid-cols-2 lg:gap-8">
          {/* Contact Info */}
          <div className="relative">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">Contact Information</h3>
            <p className="mt-3 text-lg text-gray-500 dark:text-gray-300">
              Our team is available to answer your questions.
            </p>
            <dl className="mt-8 space-y-6">
              <dt className="sr-only">Phone number</dt>
              <dd className="flex">
                <Phone className="flex-shrink-0 h-6 w-6 text-gray-400 dark:text-gray-500" aria-hidden="true" />
                <span className="ml-3 text-base text-gray-500 dark:text-gray-300">+1 (555) 123-4567</span>
              </dd>
              <dt className="sr-only">Email</dt>
              <dd className="flex">
                <Mail className="flex-shrink-0 h-6 w-6 text-gray-400 dark:text-gray-500" aria-hidden="true" />
                <span className="ml-3 text-base text-gray-500 dark:text-gray-300">support@corpsite.com</span>
              </dd>
              <dt className="sr-only">Address</dt>
              <dd className="flex">
                <MapPin className="flex-shrink-0 h-6 w-6 text-gray-400 dark:text-gray-500" aria-hidden="true" />
                <span className="ml-3 text-base text-gray-500 dark:text-gray-300">123 Business Rd, Suite 100, New York, NY 10001</span>
              </dd>
            </dl>
          </div>

          {/* Contact Form */}
          <div className="mt-12 lg:mt-0">
            <form action="#" method="POST" className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Full name
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    autoComplete="name"
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Email
                </label>
                <div className="mt-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Message
                </label>
                <div className="mt-1">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="How can we help?"
                    defaultValue={''}
                  />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};


/*
 * --- Main App Component ---
 * This is the root component that renders all other components.
 */
export default function App() {
  return (
    // We assume Tailwind is available globally.
    // We use Inter font, which is a Tailwind default.
    // We add dark mode support.
    <div className="antialiased font-inter bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
