import { Search, ChevronDown, User, Shield, Target, TrendingUp, Users } from 'lucide-react';
import { CollegeCard } from './components/CollegeCard';
import { FeatureCard } from './components/FeatureCard';
import { CourseChip } from './components/CourseChip';

export default function App() {
  const colleges = [
    {
      name: 'Stanford University',
      location: 'California, USA',
      rating: 5,
      fees: '$55,000/year',
      placement: '95%',
      image: 'https://images.unsplash.com/photo-1760111085279-6c4b6d831acc?w=400&h=300&fit=crop'
    },
    {
      name: 'MIT',
      location: 'Massachusetts, USA',
      rating: 5,
      fees: '$53,000/year',
      placement: '97%',
      image: 'https://images.unsplash.com/photo-1590579491624-f98f36d4c763?w=400&h=300&fit=crop'
    },
    {
      name: 'Harvard University',
      location: 'Massachusetts, USA',
      rating: 5,
      fees: '$51,000/year',
      placement: '96%',
      image: 'https://images.unsplash.com/photo-1726390424804-ce45974a1dfd?w=400&h=300&fit=crop'
    },
    {
      name: 'University of Oxford',
      location: 'Oxford, UK',
      rating: 5,
      fees: '£30,000/year',
      placement: '94%',
      image: 'https://images.unsplash.com/photo-1763328446274-c5ae7c07d403?w=400&h=300&fit=crop'
    }
  ];

  const courses = [
    'Engineering',
    'MBA',
    'Medical',
    'Computer Science',
    'Law',
    'Architecture',
    'Design',
    'Data Science'
  ];

  const features = [
    {
      icon: Shield,
      title: 'Trusted Reviews',
      description: 'Verified reviews from real students to help you make informed decisions'
    },
    {
      icon: Target,
      title: 'Accurate Data',
      description: 'Up-to-date information on fees, courses, and placement statistics'
    },
    {
      icon: TrendingUp,
      title: 'Easy Comparison',
      description: 'Compare colleges side-by-side to find your perfect match'
    },
    {
      icon: Users,
      title: 'Personalized Recommendations',
      description: 'Get college suggestions tailored to your preferences and goals'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">CF</span>
            </div>
            <span className="text-xl font-semibold">College Finder</span>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search colleges, courses, location…"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="px-6 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              Login
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Sign Up
            </button>
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors">
              <User className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">Find Your Perfect College</h1>
              <p className="text-xl mb-8 text-blue-100">
                Compare colleges, explore courses, and make informed decisions
              </p>
              <button className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold shadow-lg">
                Search Colleges
              </button>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1760111085279-6c4b6d831acc?w=600&h=400&fit=crop"
                  alt="College campus"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Search / Filter Bar */}
      <section className="bg-white shadow-md -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="grid grid-cols-4 gap-4">
            <div className="relative">
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                <option>Location</option>
                <option>California</option>
                <option>Massachusetts</option>
                <option>New York</option>
                <option>Texas</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                <option>Course</option>
                <option>Engineering</option>
                <option>Medical</option>
                <option>MBA</option>
                <option>Computer Science</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                <option>Budget Range</option>
                <option>Under $20,000</option>
                <option>$20,000 - $40,000</option>
                <option>$40,000 - $60,000</option>
                <option>Above $60,000</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Featured Colleges Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold mb-8">Top Colleges</h2>
          <div className="grid grid-cols-4 gap-6">
            {colleges.map((college) => (
              <CollegeCard key={college.name} {...college} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Courses Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold mb-8">Popular Courses</h2>
          <div className="grid grid-cols-4 gap-4">
            {courses.map((course) => (
              <CourseChip key={course} name={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Choose College Finder</h2>
          <div className="grid grid-cols-4 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">CF</span>
                </div>
                <span className="text-xl font-semibold">College Finder</span>
              </div>
              <p className="text-gray-400 text-sm">
                Your trusted partner in finding the perfect college for your future.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <span className="text-sm">fb</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <span className="text-sm">tw</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <span className="text-sm">in</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 College Finder. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}