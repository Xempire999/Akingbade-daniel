import React from "react";
import Navbar from "./components/Navbar";
import Button from "./components/Button";
import Card from "./components/Card";
import Section from "./components/Section";

// Hero Section
const Hero = () => (
  <Section id="home" background="gradient" className="text-center min-h-screen flex items-center">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-5xl md:text-6xl font-bold mb-6">
        Welcome to Our Business
      </h1>
      <p className="text-xl md:text-2xl mb-8 opacity-90">
        We provide exceptional services to help your business grow and succeed
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="secondary" size="lg">
          Get Started
        </Button>
        <Button variant="outline" size="lg">
          Learn More
        </Button>
      </div>
    </div>
  </Section>
);

// About Section
const About = () => (
  <Section id="about" background="gray">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl font-bold mb-6">About Our Company</h2>
        <p className="text-lg mb-6 text-gray-700">
          With over 10 years of experience, we've been helping businesses achieve their goals through innovative solutions and dedicated service.
        </p>
        <p className="text-lg mb-6 text-gray-700">
          Our team of experts is committed to delivering high-quality results that drive real business value.
        </p>
        <Button variant="primary" size="lg">
          Our Story
        </Button>
      </div>
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <h3 className="text-2xl font-bold mb-6 text-center">Why Choose Us?</h3>
        <div className="space-y-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-green-600">✓</span>
            </div>
            <span className="text-gray-700">Experienced Team</span>
          </div>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-green-600">✓</span>
            </div>
            <span className="text-gray-700">Quality Solutions</span>
          </div>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-green-600">✓</span>
            </div>
            <span className="text-gray-700">24/7 Support</span>
          </div>
        </div>
      </div>
    </div>
  </Section>
);

// Services Section
const Services = () => (
  <Section id="services">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold mb-6">Our Services</h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        We offer comprehensive solutions tailored to meet your business needs.
      </p>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      <Card hover className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl">💼</span>
        </div>
        <h3 className="text-xl font-bold mb-4">Consulting</h3>
        <p className="text-gray-600">
          Strategic business consulting to help you make informed decisions and achieve your goals.
        </p>
      </Card>
      <Card hover className="text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl">🚀</span>
        </div>
        <h3 className="text-xl font-bold mb-4">Development</h3>
        <p className="text-gray-600">
          Custom software development solutions built with modern technologies and best practices.
        </p>
      </Card>
      <Card hover className="text-center">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl">📊</span>
        </div>
        <h3 className="text-xl font-bold mb-4">Analytics</h3>
        <p className="text-gray-600">
          Data-driven insights and analytics to optimize your business performance and growth.
        </p>
      </Card>
    </div>
  </Section>
);

// Contact Section
const Contact = () => (
  <Section id="contact">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Ready to start your project? Contact us today and let's discuss how we can help your business succeed.
      </p>
    </div>
    <div className="max-w-2xl mx-auto">
      <Card className="p-8">
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="John"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Doe"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
              placeholder="Tell us about your project..."
            ></textarea>
          </div>
          <Button variant="primary" size="lg" className="w-full">
            Send Message
          </Button>
        </form>
      </Card>
    </div>
  </Section>
);

// Footer
const Footer = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Our Business</h3>
          <p className="text-gray-400">
            Delivering exceptional business solutions for over a decade.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Services</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Consulting</li>
            <li>Development</li>
            <li>Analytics</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Company</h4>
          <ul className="space-y-2 text-gray-400">
            <li>About</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Connect</h4>
          <div className="flex space-x-4">
            <span className="text-2xl cursor-pointer hover:text-blue-400 transition-colors">📧</span>
            <span className="text-2xl cursor-pointer hover:text-blue-400 transition-colors">📱</span>
            <span className="text-2xl cursor-pointer hover:text-blue-400 transition-colors">💼</span>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; 2024 Our Business. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// Main App
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}