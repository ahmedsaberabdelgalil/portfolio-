import { useEffect, useRef } from 'react';

const Skills = () => {
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      name: 'JavaScript',
      level: 'Advanced',
      description: 'ES6+, Node.js, React ecosystem',
      icon: '🟨',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      name: 'Python',
      level: 'Advanced',
      description: 'Django, Flask, Data Science, AI/ML',
      icon: '🐍',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'React',
      level: 'Advanced',
      description: 'Hooks, Context, Redux, Next.js',
      icon: '⚛️',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      name: 'TailwindCSS',
      level: 'Advanced',
      description: 'Utility-first CSS, Responsive Design',
      icon: '🎨',
      color: 'from-teal-400 to-cyan-500'
    },
    {
      name: 'Machine Learning',
      level: 'Intermediate',
      description: 'TensorFlow, Scikit-learn, Pandas',
      icon: '🤖',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Node.js',
      level: 'Intermediate',
      description: 'Express, REST APIs, Database integration',
      icon: '🟢',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Git & GitHub',
      level: 'Advanced',
      description: 'Version control, CI/CD, Collaboration',
      icon: '📚',
      color: 'from-gray-600 to-gray-800'
    },
    {
      name: 'Database Design',
      level: 'Intermediate',
      description: 'SQL, MongoDB, Database optimization',
      icon: '🗄️',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={skillsRef} className="text-center mb-16 opacity-0">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of the technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{skill.icon}</div>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                    {skill.level}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {skill.name}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {skill.description}
                </p>
              </div>

              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${skill.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-600">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Always learning and expanding my skill set</span>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
