import { 
  GraduationCap, BookOpen, Users, Phone, Mail, MapPin, 
  ArrowRight, Star, ChevronRight, Menu, X, Trophy, 
  Clock, Shield, Sparkles, TrendingUp, Award, Heart,
  CheckCircle2, Calendar, PlayCircle, MessageCircle,
  Zap, Target, Globe, Lightbulb, Brain, Rocket,
  Book, CheckCheck, ArrowUpRight, Home, Info, 
  FileText, Image as ImageIcon, Video, ChevronDown
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

// WE ACCEPT 'onNavigate' PROP TO SWITCH PAGES IN APP.JSX
function SchoolWebsite({ onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [stats, setStats] = useState({ students: 0, teachers: 0, awards: 0, years: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [isPagesDropdownOpen, setIsPagesDropdownOpen] = useState(false);
  
  // VIDEO REFERENCE FOR THE HOVER EFFECT
  const videoRef = useRef(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Mouse tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Stats Counter
  useEffect(() => {
    const targets = { students: 1200, teachers: 50, awards: 35, years: 25 };
    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;

    let current = { students: 0, teachers: 0, awards: 0, years: 0 };
    const timer = setInterval(() => {
      let allReached = true;
      Object.keys(targets).forEach(key => {
        if (current[key] < targets[key]) {
          current[key] = Math.min(current[key] + Math.ceil(targets[key] / steps), targets[key]);
          allReached = false;
        }
      });
      setStats({...current});
      if (allReached) clearInterval(timer);
    }, increment);

    return () => clearInterval(timer);
  }, []);

  // Testimonials rotator
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const testimonials = [
    { name: "Jane Mushi", role: "Parent", text: "The best decision we made was enrolling our daughter here. The teachers are passionate and caring.", avatar: "👩‍💼" },
    { name: "John Kamau", role: "Alumni 2020", text: "St. Mary Goretti prepared me for university and life. I'm grateful for the foundation I received.", avatar: "👨‍🎓" },
    { name: "Sarah Ngowi", role: "Parent", text: "Excellent facilities, dedicated staff, and a nurturing environment. Highly recommended!", avatar: "👩‍🏫" }
  ];

  const achievements = [
    { icon: Trophy, title: "National Champions", desc: "Mathematics Olympiad 2024", color: "from-yellow-400 to-orange-500" },
    { icon: Award, title: "Best School", desc: "Regional Excellence Award", color: "from-purple-400 to-pink-500" },
    { icon: Star, title: "100% Pass Rate", desc: "National Examinations", color: "from-blue-400 to-cyan-500" },
    { icon: TrendingUp, title: "Top Performance", desc: "Science & Technology", color: "from-green-400 to-emerald-500" }
  ];

  const features = [
    { icon: Shield, title: "Safe Environment", desc: "24/7 security & monitored campus", color: "from-blue-500 to-indigo-600" },
    { icon: BookOpen, title: "Modern Curriculum", desc: "International standards & methods", color: "from-purple-500 to-pink-600" },
    { icon: Users, title: "Small Classes", desc: "Personalized attention for each student", color: "from-green-500 to-teal-600" },
    { icon: Heart, title: "Pastoral Care", desc: "Moral & spiritual development", color: "from-red-500 to-rose-600" }
  ];

  const programs = [
    { icon: Brain, title: "STEM Excellence", desc: "Advanced science & technology programs", color: "bg-blue-500" },
    { icon: Globe, title: "Language Mastery", desc: "English, Swahili & French", color: "bg-green-500" },
    { icon: Lightbulb, title: "Innovation Lab", desc: "Robotics & coding workshops", color: "bg-purple-500" },
    { icon: Rocket, title: "Leadership", desc: "Student council & mentorship", color: "bg-orange-500" }
  ];

  const facilities = [
    { name: "Science Labs", icon: "🔬" },
    { name: "Computer Center", icon: "💻" },
    { name: "Sports Complex", icon: "⚽" },
    { name: "Library", icon: "📚" },
    { name: "Art Studio", icon: "🎨" },
    { name: "Music Room", icon: "🎵" }
  ];

  const schoolPages = [
    { name: "About Us", icon: Info, href: "#about" },
    { name: "Admissions", icon: FileText, href: "#admissions" },
    { name: "Gallery", icon: ImageIcon, href: "#gallery" },
    { name: "Events", icon: Calendar, href: "#events" },
    { name: "News", icon: Book, href: "#news" },
    { name: "Contact", icon: Phone, href: "#contact" }
  ];

  return (
    <div className="font-sans text-gray-800 bg-white overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-slate-900/98 backdrop-blur-2xl shadow-2xl py-3' : 'bg-slate-900 py-4'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo with hover animation */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group relative"
            onMouseEnter={() => setIsLogoHovered(true)}
            onMouseLeave={() => setIsLogoHovered(false)}
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            <div className="relative w-14 h-14">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-0.5">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                  {!isLogoHovered ? (
                    <GraduationCap size={28} className="text-white transition-transform group-hover:scale-110" />
                  ) : (
                    <div className="relative w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <PlayCircle size={24} className="text-white animate-pulse" />
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-blue-500 opacity-0 group-hover:opacity-100 animate-ping"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold leading-none text-white group-hover:text-blue-400 transition-colors">St. Mary Goretti</h1>
              <p className="text-xs text-blue-300 tracking-widest uppercase">Excellence in Education</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <a href="#home" className="text-white hover:text-blue-400 transition-colors relative group flex items-center">
              <Home size={16} className="mr-1" />
              Home
            </a>
            <a href="#about" className="text-white hover:text-blue-400 transition-colors relative group flex items-center">
              <Info size={16} className="mr-1" />
              About
            </a>
            
            {/* Pages Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsPagesDropdownOpen(true)}
              onMouseLeave={() => setIsPagesDropdownOpen(false)}
            >
              <button className="text-white hover:text-blue-400 transition-colors flex items-center group">
                <Book size={16} className="mr-1" />
                Pages
                <ChevronDown size={16} className={`ml-1 transition-transform ${isPagesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isPagesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800/98 backdrop-blur-2xl rounded-2xl shadow-2xl border border-slate-700 overflow-hidden animate-in slide-in-from-top-2">
                  <div className="py-2">
                    {schoolPages.map((page, i) => (
                      <a key={i} href={page.href} className="flex items-center px-4 py-3 text-white hover:bg-slate-700/50 hover:text-blue-400 transition-all group">
                        <page.icon size={18} className="mr-3 text-blue-400 group-hover:scale-110 transition-transform" />
                        <span>{page.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#portals" className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 px-6 py-2.5 rounded-full transition-all shadow-lg hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 active:scale-95 flex items-center text-white">
                Access Portals
                <ArrowUpRight size={16} className="ml-2" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white hover:scale-110 transition-transform" onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800/98 backdrop-blur-2xl pb-4 px-6 space-y-3 border-t border-slate-700 shadow-2xl">
             <a href="#home" className="block py-3 text-white hover:text-blue-400 flex items-center" onClick={toggleMenu}>
               <Home size={18} className="mr-2" /> Home
             </a>
             <a href="#about" className="block py-3 text-white hover:text-blue-400 flex items-center" onClick={toggleMenu}>
               <Info size={18} className="mr-2" /> About
             </a>
             <a href="#portals" className="block py-3 text-blue-400 font-bold flex items-center" onClick={toggleMenu}>
               <Shield size={18} className="mr-2" /> Login Portals
             </a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            
            {/* --- LEFT SIDE: VIDEO CIRCLE + TEXT --- */}
            <div className="md:w-3/5 text-center md:text-left" style={{transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`}}>
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                
                {/* 1. THE MAGIC VIDEO CIRCLE (Left of Text) */}
                <div className="hidden md:block relative shrink-0 group cursor-pointer perspective-1000 mt-4">
                    <div className="w-40 h-40 rounded-full border-4 border-blue-400/30 shadow-[0_0_30px_rgba(59,130,246,0.5)] overflow-hidden z-10 group-hover:border-blue-400 group-hover:shadow-[0_0_50px_rgba(59,130,246,0.8)] transition-all duration-500 relative">
                        {/* Static Logo */}
                        <div className="absolute inset-0 bg-slate-900 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-500">
                            <GraduationCap size={60} className="text-white drop-shadow-lg" />
                        </div>
                        {/* Video on Hover */}
                        <video 
                            ref={videoRef}
                            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform scale-110"
                            muted loop playsInline
                            onMouseEnter={() => videoRef.current && videoRef.current.play()}
                            onMouseLeave={() => { if(videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0; } }}
                        >
                            <source src="https://assets.mixkit.co/videos/preview/mixkit-students-walking-in-university-hallway-4264-large.mp4" type="video/mp4" />
                        </video>
                    </div>
                    {/* Pulse Ring */}
                    <div className="absolute -inset-2 bg-blue-500/20 rounded-full animate-ping opacity-75 pointer-events-none"></div>
                </div>

                {/* 2. THE TEXT CONTENT */}
                <div>
                    <div className="inline-flex items-center bg-gradient-to-r from-blue-800/60 to-purple-800/60 backdrop-blur-md text-blue-200 px-6 py-2.5 rounded-full text-sm font-bold mb-6 border border-blue-600/40 shadow-2xl">
                        <Sparkles size={18} className="mr-2 animate-pulse" />
                        ADMISSIONS OPEN FOR 2026
                        <ArrowRight size={16} className="ml-2" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
                        Empowering Minds, <br/> 
                        <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                        Shaping Futures
                        </span>
                    </h1>
                    <p className="text-blue-100 text-xl md:text-2xl mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                        St. Mary Goretti School provides a world-class education with a focus on academic excellence, moral integrity, and holistic development.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <button onClick={() => onNavigate('parent')} className="group relative bg-white text-blue-900 px-10 py-5 rounded-xl font-bold hover:bg-gray-100 transition-all shadow-2xl flex items-center justify-center">
                            Check Results 
                            <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform"/>
                        </button>
                        <a href="#about" className="group border-2 border-blue-400 text-white px-10 py-5 rounded-xl font-bold hover:bg-blue-800/50 backdrop-blur-sm transition-all flex items-center justify-center hover:scale-105 active:scale-95">
                            <PlayCircle size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                            Watch Video
                        </a>
                    </div>
                </div>
              </div>
            </div>
            
            {/* --- RIGHT SIDE: STATS CARDS --- */}
            <div className="md:w-2/5" style={{transform: `translate(${mousePosition.x * -0.03}px, ${mousePosition.y * -0.03}px)`}}>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/30 hover:scale-105 transition-transform">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-center shadow-xl">
                      <div className="text-5xl font-black mb-2">{stats.students}+</div>
                      <div className="text-sm text-blue-100 font-medium">Students</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-center shadow-xl">
                      <div className="text-5xl font-black mb-2">{stats.teachers}+</div>
                      <div className="text-sm text-purple-100 font-medium">Teachers</div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-4 flex items-center justify-between hover:scale-105 transition-transform cursor-pointer">
                    <div>
                      <div className="text-xs text-green-100 mb-1">Success Rate</div>
                      <div className="text-3xl font-black">100%</div>
                    </div>
                    <TrendingUp size={40} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '50px 50px'}}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full text-sm font-bold mb-4 shadow-lg">
              <Sparkles size={16} className="inline mr-2" />
              WHY CHOOSE US
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Building a strong foundation for lifelong success</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl border-2 border-gray-100 hover:border-transparent transition-all hover:-translate-y-3 cursor-pointer relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all shadow-xl relative z-10`}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed relative z-10">{feature.desc}</p>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles size={20} className="text-blue-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section id="programs" className="py-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full text-sm font-bold mb-4 shadow-lg">
              <Rocket size={16} className="mr-2" />
              OUR PROGRAMS
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
              Excellence in Every Subject
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {programs.map((program, i) => (
              <div key={i} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-3 cursor-pointer border-2 border-gray-100 hover:border-blue-300">
                <div className={`w-16 h-16 ${program.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110`}>
                  <program.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 leading-relaxed">{program.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-10 shadow-2xl">
            <h3 className="text-3xl font-bold text-white text-center mb-8">World-Class Facilities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {facilities.map((facility, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center hover:bg-white/20 transition-all cursor-pointer hover:scale-110 border border-white/20">
                  <div className="text-4xl mb-3">{facility.icon}</div>
                  <div className="text-white font-semibold text-sm">{facility.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PORTALS SECTION - BUTTONS ARE NOW WIRED UP */}
      <section id="portals" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">School Management Portals</h2>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">Access your personalized dashboard securely.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <div onClick={() => onNavigate('parent')} className="group bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl border-2 border-gray-100 hover:border-green-500 transition-all cursor-pointer relative overflow-hidden hover:-translate-y-2">
                    <div className="relative z-10">
                      <div className="w-20 h-20 bg-green-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
                          <Users size={36} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Parent Portal</h3>
                      <p className="text-gray-600 mb-6">Check results instantly without login.</p>
                      <div className="flex items-center text-green-600 font-bold group-hover:gap-2 transition-all">
                        Check Results Now <ChevronRight size={20} className="ml-1"/>
                      </div>
                    </div>
                </div>

                <div onClick={() => onNavigate('teacher')} className="group bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl border-2 border-gray-100 hover:border-blue-500 transition-all cursor-pointer relative overflow-hidden hover:-translate-y-2">
                    <div className="relative z-10">
                      <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
                          <BookOpen size={36} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Teacher Staff</h3>
                      <p className="text-gray-600 mb-6">Login to manage marks and classes.</p>
                      <div className="flex items-center text-blue-600 font-bold group-hover:gap-2 transition-all">
                        Staff Login <ChevronRight size={20} className="ml-1"/>
                      </div>
                    </div>
                </div>

                <div onClick={() => onNavigate('headmaster')} className="group bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl border-2 border-gray-100 hover:border-slate-800 transition-all cursor-pointer relative overflow-hidden hover:-translate-y-2">
                    <div className="relative z-10">
                      <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
                          <GraduationCap size={36} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Administration</h3>
                      <p className="text-gray-600 mb-6">Headmaster control panel.</p>
                      <div className="flex items-center text-slate-800 font-bold group-hover:gap-2 transition-all">
                        Admin Access <ChevronRight size={20} className="ml-1"/>
                      </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* ACHIEVEMENTS SECTION */}
      <section id="achievements" className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Award-Winning Excellence</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {achievements.map((achievement, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 transition-all group hover:-translate-y-2 cursor-pointer">
                <div className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center text-white mb-6`}>
                  <achievement.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600 text-sm">{achievement.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-24 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What People Say About Us</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/20">
              <div className="flex items-center justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className="text-yellow-400 fill-current mx-1 animate-pulse" />
                ))}
              </div>
              <p className="text-2xl text-center mb-8 leading-relaxed italic">"{testimonials[activeTestimonial].text}"</p>
              <div className="text-center">
                <div className="text-6xl mb-4">{testimonials[activeTestimonial].avatar}</div>
                <h4 className="text-xl font-bold">{testimonials[activeTestimonial].name}</h4>
                <p className="text-blue-300">{testimonials[activeTestimonial].role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                    <GraduationCap size={28} className="text-white" />
                    <span className="text-2xl font-bold text-white">St. Mary Goretti</span>
                </div>
                <p className="text-slate-400 leading-relaxed max-w-sm mb-6">
                    Educating the leaders of tomorrow with knowledge, integrity, and faith.
                </p>
                <div className="flex gap-3">
                  <MessageCircle size={24} className="hover:text-white cursor-pointer"/>
                  <Mail size={24} className="hover:text-white cursor-pointer"/>
                  <Phone size={24} className="hover:text-white cursor-pointer"/>
                </div>
            </div>
            
            <div>
                <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
                <ul className="space-y-3 text-sm">
                    <li><a href="#home" className="hover:text-white">Home</a></li>
                    <li><a href="#about" className="hover:text-white">About School</a></li>
                    <li><a href="#portals" className="hover:text-white">Check Results</a></li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
                <ul className="space-y-4 text-sm">
                    <li className="flex items-start"><MapPin size={18} className="mr-3"/> 123 School Road, Arusha</li>
                    <li className="flex items-center"><Phone size={18} className="mr-3"/> +255 123 456 789</li>
                    <li className="flex items-center"><Mail size={18} className="mr-3"/> info@stmarygoretti.ac.tz</li>
                </ul>
            </div>
        </div>
        <div className="container mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-center">
            <p className="text-sm text-slate-500">&copy; 2026 St. Mary Goretti School. All rights reserved. | Developed by Joshua and James</p>
        </div>
      </footer>

    </div>
  );
}

export default SchoolWebsite;