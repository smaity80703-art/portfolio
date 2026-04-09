import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Code2, Briefcase, User, ExternalLink, Menu, X } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Portfolio
            </div>

            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors ${
                    activeSection === item ? 'text-cyan-400' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="px-4 py-3 space-y-3">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize text-gray-300 hover:text-white transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center mb-6 ">
              <Code2 size={64} className="text-white" />
            </div>
          </div>
          <p className="text-5xl font-semibold bg-gradient-to-r from-pink-400 to-red-500 text-transparent bg-clip-text text-center mt-5">
  SUMAN MAITY
</p>
          <h2 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-400 bg-clip-text text-transparent">
            Software Developer
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Student | Full Stack Enthusiast | Problem Solver
          </p>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="https://github.com/smaity80703-art" className="hover:text-cyan-400 transition-all hover:scale-110 transform">
              <Github size={28} />
            </a>
            <a href="https://www.linkedin.com/in/suman-maity-ba3a73307/" className="hover:text-cyan-400 transition-all hover:scale-110 transform">
              <Linkedin size={28} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition-all hover:scale-110 transform">
              <Mail size={28} />
            </a>
          </div>
          <button
            onClick={() => scrollToSection('projects')}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105 transform"
          >
            View My Work
          </button>
        </div>
      </section>

      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8">
            <User className="mr-3 text-cyan-400" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-cyan-500/50 transition-all">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I am a motivated and enthusiastic fresher software developer with a strong interest in building user-friendly websites. I have basic knowledge of modern technologies and enjoy creating responsive and interactive interfaces. During my learning journey, </p>           <p className="text-lg text-gray-300 leading-relaxed">
              I have worked on small projects that helped me understand real-world development. I am eager to learn, grow my skills, and contribute to a team while gaining practical experience in the software industry.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex items-center justify-center mb-12">
            <Code2 className="mr-3 text-cyan-400" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold">Technical Skills</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'React', level: 85, description: 'Component-based UI development' },
              { name: 'JavaScript', level: 90, description: 'ES6+ modern JavaScript' },
              { name: 'Tailwind CSS', level: 88, description: 'Utility-first CSS framework' },
              { name: 'TypeScript', level: 75, description: 'Type-safe JavaScript' },
              { name: 'Git & GitHub', level: 82, description: 'Version control systems' },
              { name: 'Responsive Design', level: 90, description: 'Mobile-first approach' }
            ].map((skill, index) => (
              <div
                key={skill.name}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all hover:scale-105 transform"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-xl font-bold mb-2 text-cyan-400">{skill.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{skill.description}</p>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-right text-sm text-gray-400 mt-2">{skill.level}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex items-center justify-center mb-12">
            <Briefcase className="mr-3 text-cyan-400" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold">Projects</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'MindCare',
                description: 'A Mind Care is a user-friendly mental health support platform for booking and managing appointments. It aims to make emotional support more accessible and organized. with React and Tailwind CSS',
                tags: ['React', 'Tailwind', 'JavaScript'],
                
                link: 'https://mind-care-3r2g.vercel.app'
              },
              // {
              //   title: 'Task Management App',
              //   description: 'Collaborative task manager with real-time updates and team features',
              //   tags: ['React', 'TypeScript', 'CSS'],
              //   link: '#'
              // },
              // {
              //   title: 'Weather Dashboard',
              //   description: 'Interactive weather application with beautiful UI and data visualization',
              //   tags: ['JavaScript', 'API', 'Tailwind'],
              //   link: '#'
              // },
              // {
              //   title: 'Portfolio Generator',
              //   description: 'Tool to help developers create stunning portfolio websites quickly',
              //   tags: ['React', 'Tailwind', 'JavaScript'],
              //   link: '#'
              // }
            ].map((project, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all hover:scale-105 transform group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                 
                </div>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-700 rounded-full text-sm text-cyan-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl mx-auto w-full text-center">
          <div className="flex items-center justify-center mb-8">
            <Mail className="mr-3 text-cyan-400" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold">Get In Touch</h2>
          </div>
          <p className="text-xl text-gray-300 mb-8">
            I'm currently looking for new opportunities and collaborations. Whether you have a question
            or just want to say hi, feel free to reach out!
          </p>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
            <div className="space-y-6">
              <div>
                <a
                  href="mailto:developer@example.com"
                  className="text-cyan-400 hover:text-cyan-300 text-lg transition-colors"
                >
                  developer@example.com
                </a>
              </div>
              <div className="flex justify-center space-x-6">
                <a
                  href="https://github.com/smaity80703-art"
                  className="bg-slate-700 p-4 rounded-full hover:bg-cyan-500 transition-all hover:scale-110 transform"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/suman-maity-ba3a73307/"
                  className="bg-slate-700 p-4 rounded-full hover:bg-cyan-500 transition-all hover:scale-110 transform"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="#"
                  className="bg-slate-700 p-4 rounded-full hover:bg-cyan-500 transition-all hover:scale-110 transform"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 border-t border-slate-700 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2024 Software Developer Portfolio. Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
