// Course and module data structure
export const coursesData = [
  {
    id: 1,
    title: 'Business Fundamentals',
    description: 'Master the core principles of business and economics',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=300&h=200&fit=crop',
    color: '#4ECDC4',
    totalModules: 4,
    completedModules: 1,
    progress: 25,
    modules: [
      {
        id: 1,
        title: 'Intro to Economics',
        credits: 20,
        progress: 100,
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=300&h=200&fit=crop',
        color: '#4ECDC4',
        description: 'Learn the fundamentals of economic principles and market dynamics.',
        duration: '2 hours',
        lessons: [
          {
            id: 1,
            title: 'Econ Basics',
            duration: '15 Min',
            progress: 25,
            status: 'incomplete',
            icon: '📊',
            image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=300&h=200&fit=crop'
          },
          {
            id: 2,
            title: 'Decision Making',
            duration: '25 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🤔',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop'
          },
          {
            id: 3,
            title: 'Market Structures',
            duration: '35 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🏪',
            image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop'
          },
          {
            id: 4,
            title: 'Competition',
            duration: '25 Min',
            progress: 0,
            status: 'incomplete',
            icon: '⚔️',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop'
          }
        ]
      },
      {
        id: 2,
        title: 'Marketing Dynamics',
        credits: 20,
        progress: 0,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop',
        color: '#45B7B8',
        description: 'Explore modern marketing strategies and consumer behavior.',
        duration: '2.5 hours',
        lessons: [
          {
            id: 1,
            title: 'Marketing Fundamentals',
            duration: '30 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📈'
          },
          {
            id: 2,
            title: 'Consumer Psychology',
            duration: '35 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🧠'
          },
          {
            id: 3,
            title: 'Digital Marketing',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '💻'
          },
          {
            id: 4,
            title: 'Brand Strategy',
            duration: '25 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🎯'
          }
        ]
      },
      {
        id: 3,
        title: 'Financial Planning',
        credits: 20,
        progress: 0,
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop',
        color: '#96CEB4',
        description: 'Learn essential financial planning and budgeting skills.',
        duration: '2 hours',
        lessons: [
          {
            id: 1,
            title: 'Budgeting Basics',
            duration: '30 Min',
            progress: 0,
            status: 'incomplete',
            icon: '💰'
          },
          {
            id: 2,
            title: 'Investment Principles',
            duration: '35 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📊'
          },
          {
            id: 3,
            title: 'Risk Management',
            duration: '25 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🛡️'
          },
          {
            id: 4,
            title: 'Financial Goals',
            duration: '30 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🎯'
          }
        ]
      },
      {
        id: 4,
        title: 'Business Strategy',
        credits: 20,
        progress: 0,
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop',
        color: '#FFEAA7',
        description: 'Develop strategic thinking and business planning skills.',
        duration: '3 hours',
        lessons: [
          {
            id: 1,
            title: 'Strategic Planning',
            duration: '45 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🗺️'
          },
          {
            id: 2,
            title: 'Competitive Analysis',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🔍'
          },
          {
            id: 3,
            title: 'SWOT Analysis',
            duration: '35 Min',
            progress: 0,
            status: 'incomplete',
            icon: '⚖️'
          },
          {
            id: 4,
            title: 'Implementation',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🚀'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Data Science & Analytics',
    description: 'Master data analysis, statistics, and machine learning',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop',
    color: '#74b9ff',
    totalModules: 3,
    completedModules: 0,
    progress: 0,
    modules: [
      {
        id: 5,
        title: 'Data Analytics',
        credits: 25,
        progress: 0,
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop',
        color: '#74b9ff',
        description: 'Master data analysis techniques and statistical methods.',
        duration: '3 hours',
        lessons: [
          {
            id: 1,
            title: 'Data Collection',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📊'
          },
          {
            id: 2,
            title: 'Statistical Analysis',
            duration: '45 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📈'
          },
          {
            id: 3,
            title: 'Data Visualization',
            duration: '35 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📊'
          },
          {
            id: 4,
            title: 'Insights & Reporting',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📋'
          }
        ]
      },
      {
        id: 6,
        title: 'Machine Learning',
        credits: 30,
        progress: 0,
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop',
        color: '#a29bfe',
        description: 'Introduction to machine learning algorithms and applications.',
        duration: '4 hours',
        lessons: [
          {
            id: 1,
            title: 'ML Fundamentals',
            duration: '50 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🤖'
          },
          {
            id: 2,
            title: 'Supervised Learning',
            duration: '60 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🎯'
          },
          {
            id: 3,
            title: 'Unsupervised Learning',
            duration: '50 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🔍'
          },
          {
            id: 4,
            title: 'Model Evaluation',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📊'
          }
        ]
      },
      {
        id: 7,
        title: 'Python for Data Science',
        credits: 25,
        progress: 0,
        image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop',
        color: '#fd79a8',
        description: 'Learn Python programming for data science applications.',
        duration: '3.5 hours',
        lessons: [
          {
            id: 1,
            title: 'Python Basics',
            duration: '45 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🐍'
          },
          {
            id: 2,
            title: 'Pandas & NumPy',
            duration: '55 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📊'
          },
          {
            id: 3,
            title: 'Data Manipulation',
            duration: '50 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🔧'
          },
          {
            id: 4,
            title: 'Visualization Libraries',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '📈'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Technology & Innovation',
    description: 'Explore emerging technologies and innovation frameworks',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop',
    color: '#00b894',
    totalModules: 2,
    completedModules: 0,
    progress: 0,
    modules: [
      {
        id: 8,
        title: 'Digital Transformation',
        credits: 20,
        progress: 0,
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop',
        color: '#00b894',
        description: 'Understand digital transformation strategies and implementation.',
        duration: '2.5 hours',
        lessons: [
          {
            id: 1,
            title: 'Digital Strategy',
            duration: '35 Min',
            progress: 0,
            status: 'incomplete',
            icon: '💻'
          },
          {
            id: 2,
            title: 'Technology Adoption',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🔄'
          },
          {
            id: 3,
            title: 'Change Management',
            duration: '35 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🔄'
          },
          {
            id: 4,
            title: 'Digital Culture',
            duration: '30 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🌐'
          }
        ]
      },
      {
        id: 9,
        title: 'Innovation Management',
        credits: 25,
        progress: 0,
        image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=300&h=200&fit=crop',
        color: '#fdcb6e',
        description: 'Learn to manage and foster innovation in organizations.',
        duration: '3 hours',
        lessons: [
          {
            id: 1,
            title: 'Innovation Process',
            duration: '45 Min',
            progress: 0,
            status: 'incomplete',
            icon: '💡'
          },
          {
            id: 2,
            title: 'Creative Thinking',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🧠'
          },
          {
            id: 3,
            title: 'Innovation Culture',
            duration: '35 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🌟'
          },
          {
            id: 4,
            title: 'Implementation',
            duration: '40 Min',
            progress: 0,
            status: 'incomplete',
            icon: '🚀'
          }
        ]
      }
    ]
  }
];

// Helper functions
export const getCourseById = (courseId) => {
  return coursesData.find(course => course.id === courseId);
};

export const getModuleById = (moduleId) => {
  for (const course of coursesData) {
    const module = course.modules.find(mod => mod.id === moduleId);
    if (module) {
      return { ...module, courseId: course.id };
    }
  }
  return null;
};

export const getModulesByCourseId = (courseId) => {
  const course = getCourseById(courseId);
  return course ? course.modules : [];
};
