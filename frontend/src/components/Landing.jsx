import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, GraduationCap, Clock, Star, Smartphone, ShieldCheck, MessageCircle, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'Learners', value: '1K+', icon: <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" /> },
  { label: 'Success Rate', value: '100%', icon: <BookOpen className="h-8 w-8 text-green-600 mx-auto mb-2" /> },
  { label: 'Educator', value: '1', icon: <GraduationCap className="h-8 w-8 text-purple-600 mx-auto mb-2" /> },
  { label: 'Minutes Watched', value: '1M+', icon: <Clock className="h-8 w-8 text-yellow-500 mx-auto mb-2" /> },
];

const goals = [
  'IIT JEE',
  'NEET UG',
  'CBSE 12',
  'CBSE 11',
  'CBSE 10',
  'CBSE 9',
  'CBSE 8',
];

const features = [
  {
    title: 'Daily Live Classes',
    desc: 'Chat with educators, ask questions, answer live polls, and get your doubts cleared – all while the class is going on.',
    icon: <MessageCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />,
  },
  {
    title: 'Practice and Revise',
    desc: 'Practice section, mock tests, and lecture notes shared as PDFs for your revision.',
    icon: <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />,
  },
  {
    title: 'Learn Anytime, Anywhere',
    desc: 'One subscription gets you access to all our live and recorded classes to watch from the comfort of any of your devices.',
    icon: <Smartphone className="h-8 w-8 text-green-600 mx-auto mb-2" />,
  },
  {
    title: 'Secure & Reliable',
    desc: 'Your data is safe with us. Enjoy a smooth and secure learning experience.',
    icon: <ShieldCheck className="h-8 w-8 text-purple-600 mx-auto mb-2" />,
  },
  {
    title: 'Track Your Progress',
    desc: 'Monitor your learning journey and achievements with detailed analytics.',
    icon: <TrendingUp className="h-8 w-8 text-pink-600 mx-auto mb-2" />,
  },
];

const HeroIllustration = () => (
  <svg width="340" height="260" viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="90" cy="90" r="70" fill="#E0E7FF" />
    <circle cx="250" cy="120" r="80" fill="#FDE68A" />
    <ellipse cx="170" cy="200" rx="120" ry="40" fill="#F3F4F6" />
    <rect x="110" y="80" width="120" height="60" rx="16" fill="#60A5FA" />
    <rect x="130" y="100" width="80" height="20" rx="8" fill="#fff" />
    <circle cx="150" cy="110" r="6" fill="#F87171" />
    <circle cx="170" cy="110" r="6" fill="#34D399" />
    <circle cx="190" cy="110" r="6" fill="#FBBF24" />
  </svg>
);

const Landing = () => (
  <div className="min-h-screen bg-white flex flex-col">
    {/* Header */}
    <header className="w-full flex items-center justify-between px-8 py-2 border-b bg-white/80">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-blue-700 tracking-tight">Shankar IIT Classes</span>
      </div>
      <div className="flex gap-3">
        <Link to="/login" className="px-5 py-2 border border-blue-700 text-blue-700 rounded-lg font-semibold hover:bg-blue-50 transition">Log in</Link>
        <Link to="/register" className="px-5 py-2 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition">Join for free</Link>
      </div>
    </header>

    {/* Hero Section */}
    <section className="flex flex-col md:flex-row items-center justify-center flex-1 px-8 py-12 max-w-7xl mx-auto w-full gap-12">
      {/* Left: Text and Form */}
      <div className="flex-1 max-w-xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">Crack your goal with <br />India’s top educators</h1>
        <p className="text-lg text-gray-700 mb-4">Over <span className="text-green-600 font-bold">10 crore</span> learners trust us for their preparation</p>
        <form className="mb-2 flex items-center gap-2">
          <div className="flex items-center border rounded-lg overflow-hidden bg-white shadow-sm">
            <span className="flex items-center px-3 bg-gray-100 border-r text-lg">🇮🇳 +91</span>
            <input type="tel" className="px-3 py-2 outline-none w-48" placeholder="Enter your mobile number" />
          </div>
          <button type="submit" className="px-6 py-2 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition">Join for free</button>
        </form>
        <div className="text-gray-400 text-sm ml-1">We’ll send an OTP for verification</div>
      </div>
      {/* Right: Illustration */}
      <div className="flex-1 flex justify-center items-center">
        <img 
          src="https://static.uacdn.net/production/_next/static/images/home-illustration.svg?q=75&auto=format%2Ccompress&w=640" 
          alt="Learning illustration" 
          className="max-w-full h-auto md:max-w-lg rounded-xl shadow-lg" 
        />
      </div>
    </section>

    {/* Stats Section */}
    <div className="flex flex-wrap justify-center gap-8 bg-white py-10 shadow-inner">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow hover:shadow-lg transition-all w-48">
          {stat.icon}
          <div className="text-3xl font-extrabold text-blue-700 mb-1">{stat.value}</div>
          <div className="text-gray-600 text-lg font-medium">{stat.label}</div>
        </div>
      ))}
    </div>

    {/* Popular Goals Section */}
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">Popular Goals</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {goals.map((goal) => (
          <div key={goal} className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-6 py-3 rounded-full font-semibold text-lg shadow hover:scale-105 hover:bg-blue-200 transition-transform cursor-pointer border border-blue-200">
            {goal}
          </div>
        ))}
      </div>
    </div>

    {/* Features Section */}
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-8">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="bg-white rounded-2xl shadow-lg p-8 text-center border border-blue-100 hover:shadow-2xl transition-all">
              {feature.icon}
              <h3 className="text-xl font-semibold text-blue-600 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* App Download Section */}
    <div className="bg-white py-12 text-center">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Get the learning app</h2>
      <p className="text-gray-600 mb-6">Download lessons and learn anytime, anywhere with our app</p>
      <div className="flex justify-center gap-4">
        <a href="#" className="inline-block bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition">App Store</a>
        <a href="#" className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">Play Store</a>
      </div>
    </div>

    {/* Contact & Footer */}
    <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-12 mt-auto border-t-4 border-blue-700 shadow-inner">
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold mb-2 text-lg tracking-wide">Shankar IIT Classes</h3>
          <p className="text-blue-100 leading-relaxed">Democratising education, making it accessible to all. Join the revolution, learn on our platform.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2 flex items-center gap-2">Contact Us</h4>
          <p className="flex items-center gap-2"><svg className="h-5 w-5 text-blue-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 01-8 0m8 0a4 4 0 00-8 0m8 0V8a4 4 0 00-8 0v4m8 0v4a4 4 0 01-8 0v-4" /></svg>Email: <span className="underline">umasfri2012@gmail.com</span></p>
          <p className="flex items-center gap-2"><svg className="h-5 w-5 text-blue-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.7 1.06l.94 1.88a2 2 0 01-.45 2.45l-1.27 1.02a11.05 11.05 0 005.06 5.06l1.02-1.27a2 2 0 012.45-.45l1.88.94A2 2 0 0121 18.72V21a2 2 0 01-2 2h-1C9.163 23 1 14.837 1 5V4a2 2 0 012-2z" /></svg>Phone: <span className="underline">+91 9410361161</span></p>
          <p className="flex items-center gap-2"><svg className="h-5 w-5 text-blue-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.7 1.06l.94 1.88a2 2 0 01-.45 2.45l-1.27 1.02a11.05 11.05 0 005.06 5.06l1.02-1.27a2 2 0 012.45-.45l1.88.94A2 2 0 0121 18.72V21a2 2 0 01-2 2h-1C9.163 23 1 14.837 1 5V4a2 2 0 012-2z" /></svg>Phone: <span className="underline">+91 9760268536</span></p>
          <p className="flex items-center gap-2"><svg className="h-5 w-5 text-blue-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.418 0-8-4.03-8-9a8 8 0 1116 0c0 4.97-3.582 9-8 9zm0-11a2 2 0 100 4 2 2 0 000-4z" /></svg>Address: <span className="underline">MIG-170 ADA Naini Prayagraj 211008</span></p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Company</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline hover:text-blue-300 transition">About Us</a></li>
            <li><a href="#" className="hover:underline hover:text-blue-300 transition">Careers</a></li>
            <li><a href="#" className="hover:underline hover:text-blue-300 transition">Blogs</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Help & Support</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline hover:text-blue-300 transition">User Guidelines</a></li>
            <li><a href="#" className="hover:underline hover:text-blue-300 transition">Refund Policy</a></li>
            <li><a href="#" className="hover:underline hover:text-blue-300 transition">Contact Support</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-blue-200 mt-8 text-sm tracking-wide">© 2025 Shankar IIT Classes. All rights reserved.</div>
    </footer>
  </div>
);

export default Landing; 