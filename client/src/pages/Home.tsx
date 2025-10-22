import { useEffect, useState } from 'react';
import { Mail, Github, Linkedin, Instagram, MessageCircle } from 'lucide-react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: Github,
      color: '#000000',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: Linkedin,
      color: '#0077B5',
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com',
      icon: Instagram,
      color: '#E4405F',
    },
    {
      name: 'Email',
      url: 'mailto:hello@reallygreatsite.com',
      icon: Mail,
      color: '#DC143C',
    },
  ];

  return (
    <div className="min-h-screen mario-bg relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Clouds */}
        <div
          className="absolute top-12 left-10 opacity-70 transition-transform"
          style={{ transform: `translateX(${scrollY * 0.1}px)` }}
        >
          <div className="text-6xl">☁️</div>
        </div>
        <div
          className="absolute top-32 right-20 opacity-60 transition-transform"
          style={{ transform: `translateX(${scrollY * -0.15}px)` }}
        >
          <div className="text-5xl">☁️</div>
        </div>

        {/* Decorative Blocks */}
        <div className="absolute bottom-20 left-5 w-8 h-8 mario-block animate-bounce" />
        <div className="absolute bottom-40 right-10 w-6 h-6 mario-block" style={{ animationDelay: '0.2s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header Navigation */}
        <header className="sticky top-0 z-50 bg-[#5B7FBD] border-b-4 border-black shadow-lg">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="mario-title text-2xl">OLIVIA</div>
            <nav className="hidden md:flex gap-6">
              <a href="#about" className="pixel-text text-white hover:text-yellow-300 transition">
                ABOUT
              </a>
              <a href="#experience" className="pixel-text text-white hover:text-yellow-300 transition">
                EXPERIENCE
              </a>
              <a href="#skills" className="pixel-text text-white hover:text-yellow-300 transition">
                SKILLS
              </a>
              <a href="#contact" className="pixel-text text-white hover:text-yellow-300 transition">
                CONTACT
              </a>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Character Avatar */}
            <div className="flex justify-center">
              <div className="relative">
                {/* Olivia's Photo */}
                <div className="w-48 h-48 md:w-64 md:h-64 mario-card flex items-center justify-center pulse-glow overflow-hidden rounded-full border-4 border-black">
                  <img 
                    src="/olivia-avatar.png" 
                    alt="Olivia Wilson" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Badge */}
                <div className="absolute -top-4 -right-4 w-20 h-20 mario-block flex items-center justify-center animate-bounce">
                  <div className="pixel-text text-black text-xs font-bold text-center">ADMIN</div>
                </div>
              </div>
            </div>

            {/* Introduction Text */}
            <div className="space-y-6">
              <div>
                <h1 className="mario-title text-4xl md:text-5xl mb-4">OLIVIA WILSON</h1>
                <h2 className="mario-subtitle text-2xl md:text-3xl mb-6">ADMINISTRATION MANAGER</h2>
              </div>

              <div className="mario-card p-6 space-y-4">
                <p className="pixel-text text-black text-sm leading-relaxed">
                  Welcome to my digital portfolio! I'm an Administration Manager with expertise in comprehensive administrative support, project management, and corporate operations.
                </p>
                <p className="pixel-text text-black text-sm leading-relaxed">
                  With years of experience at Fauget Company, I've mastered agenda management, document control, and team coordination. Let's level up your business operations!
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="mario-button text-sm"
                >
                  CONTACT ME
                </a>
                <a
                  href="#experience"
                  className="mario-button bg-green-600 hover:bg-green-700 text-sm"
                >
                  MY EXPERIENCE
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-[#FFD700] border-y-4 border-black py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mario-title text-3xl md:text-4xl mb-12 text-center">ABOUT ME</h2>

            <div className="max-w-3xl mx-auto">
              <div className="mario-card p-8 space-y-4">
                <p className="pixel-text text-black text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas libero lectus, rhoncus vel aliquam quis, tempor nec nunc. Maecenas porttitor imperdiet ante et consectetur.
                </p>
                <p className="pixel-text text-black text-sm leading-relaxed">
                  Vestibulum ultrices nisi sed ex ornare, ut dignissim mauris fringilla. My passion for organization and efficiency drives me to deliver exceptional results in every project.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mario-title text-3xl md:text-4xl mb-12 text-center">WORK EXPERIENCE</h2>

            <div className="max-w-4xl mx-auto space-y-8">
              {/* Job 1 */}
              <div className="mario-card p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="pixel-text text-black font-bold text-lg">Assistant Manager</h3>
                    <p className="pixel-text text-black text-sm">Fauget Company</p>
                  </div>
                  <span className="pixel-text text-black text-xs whitespace-nowrap bg-white px-3 py-1 border-2 border-black">
                    2019 - NOW
                  </span>
                </div>
                <p className="pixel-text text-black text-sm leading-relaxed">
                  Comprehensive administrative assistance to Management. Agenda follow-up. Review of documents suitability and file control. File maintenance.
                </p>
              </div>

              {/* Job 2 */}
              <div className="mario-card p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="pixel-text text-black font-bold text-lg">Assistant Manager</h3>
                    <p className="pixel-text text-black text-sm">Fauget Company</p>
                  </div>
                  <span className="pixel-text text-black text-xs whitespace-nowrap bg-white px-3 py-1 border-2 border-black">
                    2017 - 2018
                  </span>
                </div>
                <p className="pixel-text text-black text-sm leading-relaxed">
                  Comprehensive administrative assistance to Management. Agenda follow-up. Review of documents suitability and file control. File maintenance.
                </p>
              </div>

              {/* Job 3 */}
              <div className="mario-card p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="pixel-text text-black font-bold text-lg">Administrative Assistant</h3>
                    <p className="pixel-text text-black text-sm">Fauget Company</p>
                  </div>
                  <span className="pixel-text text-black text-xs whitespace-nowrap bg-white px-3 py-1 border-2 border-black">
                    2016 - 2017
                  </span>
                </div>
                <p className="pixel-text text-black text-sm leading-relaxed">
                  Customer Reception. Switchboard management. Attendance at the front desk. Check-in and check-out book organization. File maintenance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="bg-[#228B22] border-y-4 border-black py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mario-title text-3xl md:text-4xl mb-12 text-center text-white">EDUCATION</h2>

            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-white border-4 border-black p-6 space-y-2">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="pixel-text text-black font-bold text-lg">Bachelor in Business Administration</h3>
                    <p className="pixel-text text-black text-sm">Fauget University</p>
                  </div>
                  <span className="pixel-text text-black text-xs whitespace-nowrap bg-yellow-300 px-3 py-1 border-2 border-black">
                    2009 - 2014
                  </span>
                </div>
              </div>

              <div className="bg-white border-4 border-black p-6 space-y-2">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="pixel-text text-black font-bold text-lg">High School Diploma</h3>
                    <p className="pixel-text text-black text-sm">Fauget High School - Graduated with honors</p>
                  </div>
                  <span className="pixel-text text-black text-xs whitespace-nowrap bg-yellow-300 px-3 py-1 border-2 border-black">
                    2004 - 2008
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mario-title text-3xl md:text-4xl mb-12 text-center">SKILLS & EXTRAS</h2>

            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
              {/* Skills Column 1 */}
              <div className="space-y-4">
                <div className="mario-card p-4">
                  <h3 className="pixel-text text-black font-bold mb-2">Project Management Tools</h3>
                  <p className="pixel-text text-black text-xs">Advanced proficiency in project planning and execution</p>
                </div>
                <div className="mario-card p-4">
                  <h3 className="pixel-text text-black font-bold mb-2">Advanced Administration Software</h3>
                  <p className="pixel-text text-black text-xs">Expert in administrative systems and tools</p>
                </div>
                <div className="mario-card p-4">
                  <h3 className="pixel-text text-black font-bold mb-2">Corporate Sales Account Management</h3>
                  <p className="pixel-text text-black text-xs">Strategic account management and client relations</p>
                </div>
              </div>

              {/* Skills Column 2 */}
              <div className="space-y-4">
                <div className="mario-card p-4">
                  <h3 className="pixel-text text-black font-bold mb-2">Social Media Management</h3>
                  <p className="pixel-text text-black text-xs">Digital presence and online engagement</p>
                </div>
                <div className="mario-card p-4">
                  <h3 className="pixel-text text-black font-bold mb-2">Spanish Language Proficiency</h3>
                  <p className="pixel-text text-black text-xs">Fluent in Spanish for international communication</p>
                </div>
                <div className="mario-card p-4">
                  <h3 className="pixel-text text-black font-bold mb-2">Team Coordination</h3>
                  <p className="pixel-text text-black text-xs">Expert in managing teams and cross-functional projects</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-[#DC143C] border-y-4 border-black py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mario-title text-3xl md:text-4xl mb-12 text-center text-white">GET IN TOUCH</h2>

            <div className="max-w-2xl mx-auto space-y-8">
              {/* Contact Info */}
              <div className="bg-white border-4 border-black p-8 space-y-4">
                <div className="space-y-2">
                  <h3 className="pixel-text text-black font-bold">📞 Phone</h3>
                  <p className="pixel-text text-black text-sm">+123-456-7890</p>
                </div>
                <div className="space-y-2">
                  <h3 className="pixel-text text-black font-bold">📧 Email</h3>
                  <p className="pixel-text text-black text-sm">hello@reallygreatsite.com</p>
                </div>
                <div className="space-y-2">
                  <h3 className="pixel-text text-black font-bold">📍 Location</h3>
                  <p className="pixel-text text-black text-sm">123 Anywhere St., Any City</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h3 className="mario-subtitle text-xl text-white text-center">FOLLOW ME</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mario-card flex flex-col items-center justify-center p-4 hover:scale-110 transition-transform"
                      >
                        <Icon size={32} color={link.color} className="mb-2" />
                        <span className="pixel-text text-black text-xs text-center">{link.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#5B7FBD] border-t-4 border-black py-8">
          <div className="container mx-auto px-4 text-center">
            <p className="pixel-text text-white text-xs">
              © 2024 OLIVIA WILSON | ADMINISTRATION MANAGER | LEVEL UP YOUR BUSINESS
            </p>
          </div>
        </footer>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 mario-button bg-green-600 hover:bg-green-700 rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        title="Contact via WhatsApp"
      >
        <MessageCircle size={32} className="text-white" />
      </a>
    </div>
  );
}

