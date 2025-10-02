import React from 'react';

import { useState } from 'react';
import { Home, FileText, Users, Settings, Search, Filter, ThumbsUp, MessageSquare, Upload, Edit, Check, X, Menu, LayoutDashboard } from 'lucide-react';

const About = () => {
  const [currentScreen, setCurrentScreen] = useState('public-home');

  const screens = {
    'public-home': 'Public Website - Home',
    'public-category': 'Public Website - Category View',
    'public-paper': 'Public Website - Paper Detail',
    'dashboard-home': 'Dashboard - User Home',
    'dashboard-upload': 'Dashboard - Upload Paper',
    'dashboard-my-papers': 'Dashboard - My Papers',
    'admin-pending': 'Admin - Pending Approvals',
    'admin-all-papers': 'Admin - All Papers'
  };

  const PublicHome = () => (
    <div className="h-full bg-gray-50 overflow-auto">
      <div className="bg-white border-b-2 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-xl font-bold">ResearchHub</div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 border rounded">Login</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded">Register</button>
          </div>
        </div>
      </div>

      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Discover Research Papers</h1>
          <p className="text-lg mb-8">Browse thousands of research papers from universities worldwide</p>
          <div className="max-w-2xl mx-auto flex gap-2">
            <input className="flex-1 px-4 py-3 bg-white rounded text-gray-800" placeholder="Search papers, authors, topics..." />
            <button className="px-6 py-3 bg-white text-blue-600 rounded font-semibold">Search</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-4 flex-wrap">
          <select className="px-4 py-2 border rounded bg-white">
            <option>All Categories</option>
            <option>Computer Science</option>
            <option>Medicine</option>
            <option>Engineering</option>
          </select>
          <select className="px-4 py-2 border rounded bg-white">
            <option>All Types</option>
            <option>Research Paper</option>
            <option>Review Article</option>
            <option>Case Study</option>
          </select>
          <select className="px-4 py-2 border rounded bg-white">
            <option>All Universities</option>
            <option>MIT</option>
            <option>Stanford</option>
            <option>Oxford</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <h2 className="text-2xl font-bold mb-6">Latest Papers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-white p-6 rounded-lg border hover:shadow-lg cursor-pointer" onClick={() => setCurrentScreen('public-paper')}>
              <div className="text-xs text-blue-600 mb-2">Computer Science</div>
              <h3 className="font-bold mb-2">Machine Learning Applications in Healthcare</h3>
              <p className="text-sm text-gray-600 mb-3">Stanford University</p>
              <p className="text-sm text-gray-500 mb-4">Dr. Jane Smith • Published 2024</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1"><ThumbsUp size={16} /> 234</span>
                <span className="flex items-center gap-1"><MessageSquare size={16} /> 45</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PublicPaper = () => (
    <div className="h-full bg-gray-50 overflow-auto">
      <div className="bg-white border-b-2 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-xl font-bold">ResearchHub</div>
          <button onClick={() => setCurrentScreen('public-home')} className="text-blue-600">← Back to Home</button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white p-8 rounded-lg mb-6">
          <div className="text-xs text-blue-600 mb-2">Computer Science • Research Paper</div>
          <h1 className="text-3xl font-bold mb-4">Machine Learning Applications in Healthcare</h1>
          <div className="flex items-center gap-4 text-gray-600 mb-4">
            <span>Dr. Jane Smith</span>
            <span>•</span>
            <span>Stanford University</span>
            <span>•</span>
            <span>March 2024</span>
          </div>
          <div className="flex items-center gap-6 text-gray-600">
            <button className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50">
              <ThumbsUp size={18} /> Like (234)
            </button>
            <button className="px-4 py-2 border rounded hover:bg-gray-50">Download PDF</button>
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg mb-6">
          <h2 className="text-xl font-bold mb-4">Abstract</h2>
          <p className="text-gray-700 leading-relaxed">
            This paper explores the integration of machine learning algorithms in healthcare systems. Our research demonstrates significant improvements in diagnostic accuracy and patient outcomes through the implementation of neural network models.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg mb-6">
          <h2 className="text-xl font-bold mb-4">Full Paper</h2>
          <div className="prose max-w-none text-gray-700">
            <p className="mb-4">Full paper content or embedded PDF viewer would be displayed here...</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <MessageSquare /> Comments (45)
          </h2>
          <div className="mb-6">
            <textarea className="w-full p-3 border rounded" rows={3} placeholder="Add your comment..."></textarea>
            <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">Post Comment</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="border-b pb-4">
                <div className="font-semibold mb-1">User Name</div>
                <p className="text-gray-700 mb-2">Great research! This provides valuable insights into the field.</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>2 days ago</span>
                  <button className="flex items-center gap-1"><ThumbsUp size={14} /> 12</button>
                  <button>Reply</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const DashboardHome = () => (
    <div className="flex h-full">
      <div className="w-64 bg-gray-900 text-white p-4">
        <div className="text-xl font-bold mb-8">Dashboard</div>
        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 rounded" onClick={() => setCurrentScreen('dashboard-home')}>
            <LayoutDashboard size={20} /> Overview
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded" onClick={() => setCurrentScreen('dashboard-upload')}>
            <Upload size={20} /> Upload Paper
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded" onClick={() => setCurrentScreen('dashboard-my-papers')}>
            <FileText size={20} /> My Papers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Search size={20} /> Browse Papers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Settings size={20} /> Settings
          </button>
        </nav>
      </div>

      <div className="flex-1 bg-gray-50 p-8 overflow-auto">
        <h1 className="text-3xl font-bold mb-8">Welcome back, Dr. Smith!</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg border">
            <div className="text-gray-600 mb-2">Published Papers</div>
            <div className="text-3xl font-bold">12</div>
          </div>
          <div className="bg-white p-6 rounded-lg border">
            <div className="text-gray-600 mb-2">Pending Approval</div>
            <div className="text-3xl font-bold text-yellow-600">3</div>
          </div>
          <div className="bg-white p-6 rounded-lg border">
            <div className="text-gray-600 mb-2">Total Views</div>
            <div className="text-3xl font-bold">2,845</div>
          </div>
          <div className="bg-white p-6 rounded-lg border">
            <div className="text-gray-600 mb-2">Total Reactions</div>
            <div className="text-3xl font-bold">486</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between py-3 border-b">
                <div>
                  <div className="font-semibold">New comment on Machine Learning Paper</div>
                  <div className="text-sm text-gray-500">2 hours ago</div>
                </div>
                <button className="text-blue-600">View</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const DashboardUpload = () => (
    <div className="flex h-full">
      <div className="w-64 bg-gray-900 text-white p-4">
        <div className="text-xl font-bold mb-8">Dashboard</div>
        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded" onClick={() => setCurrentScreen('dashboard-home')}>
            <LayoutDashboard size={20} /> Overview
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 rounded">
            <Upload size={20} /> Upload Paper
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded" onClick={() => setCurrentScreen('dashboard-my-papers')}>
            <FileText size={20} /> My Papers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Search size={20} /> Browse Papers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Settings size={20} /> Settings
          </button>
        </nav>
      </div>

      <div className="flex-1 bg-gray-50 p-8 overflow-auto">
        <h1 className="text-3xl font-bold mb-8">Upload Research Paper</h1>
        
        <div className="max-w-3xl bg-white p-8 rounded-lg border">
          <div className="space-y-6">
            <div>
              <label className="block font-semibold mb-2">Paper Title *</label>
              <input type="text" className="w-full p-3 border rounded" placeholder="Enter paper title" />
            </div>

            <div>
              <label className="block font-semibold mb-2">Upload Format *</label>
              <div className="flex gap-4 mb-4">
                <label className="flex items-center gap-2">
                  <input type="radio" name="format" defaultChecked />
                  <span>PDF Upload</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="format" />
                  <span>Text Format</span>
                </label>
              </div>
              <div className="border-2 border-dashed rounded-lg p-12 text-center bg-gray-50">
                <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-2">Drag and drop your PDF file here</p>
                <p className="text-sm text-gray-500 mb-4">or</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded">Browse Files</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-2">Category *</label>
                <select className="w-full p-3 border rounded">
                  <option>Select category</option>
                  <option>Computer Science</option>
                  <option>Medicine</option>
                  <option>Engineering</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-2">Paper Type *</label>
                <select className="w-full p-3 border rounded">
                  <option>Select type</option>
                  <option>Research Paper</option>
                  <option>Review Article</option>
                  <option>Case Study</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">University *</label>
              <input type="text" className="w-full p-3 border rounded" placeholder="Enter university name" />
            </div>

            <div>
              <label className="block font-semibold mb-2">Abstract *</label>
              <textarea className="w-full p-3 border rounded" rows={5} placeholder="Enter paper abstract"></textarea>
            </div>

            <div>
              <label className="block font-semibold mb-2">Keywords</label>
              <input type="text" className="w-full p-3 border rounded" placeholder="machine learning, healthcare, AI (comma separated)" />
            </div>

            <div className="flex gap-4 pt-4">
              <button className="px-6 py-3 bg-blue-600 text-white rounded font-semibold">Submit for Approval</button>
              <button className="px-6 py-3 border rounded">Save as Draft</button>
              <button className="px-6 py-3 border rounded">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const DashboardMyPapers = () => (
    <div className="flex h-full">
      <div className="w-64 bg-gray-900 text-white p-4">
        <div className="text-xl font-bold mb-8">Dashboard</div>
        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded" onClick={() => setCurrentScreen('dashboard-home')}>
            <LayoutDashboard size={20} /> Overview
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded" onClick={() => setCurrentScreen('dashboard-upload')}>
            <Upload size={20} /> Upload Paper
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 rounded">
            <FileText size={20} /> My Papers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Search size={20} /> Browse Papers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Settings size={20} /> Settings
          </button>
        </nav>
      </div>

      <div className="flex-1 bg-gray-50 p-8 overflow-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">My Papers</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => setCurrentScreen('dashboard-upload')}>Upload New</button>
        </div>

        <div className="flex gap-4 mb-6">
          <button className="px-4 py-2 bg-white border rounded">All (12)</button>
          <button className="px-4 py-2 bg-white border rounded">Published (8)</button>
          <button className="px-4 py-2 bg-white border rounded">Pending (3)</button>
          <button className="px-4 py-2 bg-white border rounded">Draft (1)</button>
        </div>

        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4 font-semibold">Paper Title</th>
                <th className="text-left p-4 font-semibold">Category</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-left p-4 font-semibold">Views</th>
                <th className="text-left p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { title: "Machine Learning in Healthcare", category: "Computer Science", status: "Published", views: 845 },
                { title: "Neural Networks Research", category: "Computer Science", status: "Published", views: 623 },
                { title: "AI Ethics Study", category: "Computer Science", status: "Pending", views: 0 },
                { title: "Data Science Applications", category: "Computer Science", status: "Draft", views: 0 }
              ].map((paper, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="p-4">{paper.title}</td>
                  <td className="p-4">{paper.category}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      paper.status === 'Published' ? 'bg-green-100 text-green-700' :
                      paper.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {paper.status}
                    </span>
                  </td>
                  <td className="p-4">{paper.views}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 text-gray-600 hover:bg-gray-50 rounded">View</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const AdminPending = () => (
    <div className="flex h-full">
      <div className="w-64 bg-gray-900 text-white p-4">
        <div className="text-xl font-bold mb-8">Admin Panel</div>
        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 rounded">
            <FileText size={20} /> Pending Approvals
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded" onClick={() => setCurrentScreen('admin-all-papers')}>
            <FileText size={20} /> All Papers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Users size={20} /> Users
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Settings size={20} /> Settings
          </button>
        </nav>
      </div>

      <div className="flex-1 bg-gray-50 p-8 overflow-auto">
        <h1 className="text-3xl font-bold mb-8">Pending Approvals (12)</h1>

        <div className="space-y-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white p-6 rounded-lg border">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">Pending Review</span>
                    <span className="text-sm text-gray-500">Submitted 2 days ago</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Advanced Neural Network Architectures</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <span>Dr. John Doe</span>
                    <span>•</span>
                    <span>MIT</span>
                    <span>•</span>
                    <span>Computer Science</span>
                  </div>
                  <p className="text-gray-700 mb-4">
                    This paper explores novel approaches to neural network architecture design focusing on efficiency and accuracy.
                  </p>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50">View Full Paper</button>
                    <button className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50">View Profile</button>
                  </div>
                </div>
                <div className="flex flex-col gap-2 ml-6">
                  <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                    <Check size={18} /> Approve
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                    <X size={18} /> Decline
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AdminAllPapers = () => (
    <div className="flex h-full">
      <div className="w-64 bg-gray-900 text-white p-4">
        <div className="text-xl font-bold mb-8">Admin Panel</div>
        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded" onClick={() => setCurrentScreen('admin-pending')}>
            <FileText size={20} /> Pending Approvals
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 rounded">
            <FileText size={20} /> All Papers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Users size={20} /> Users
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded">
            <Settings size={20} /> Settings
          </button>
        </nav>
      </div>

      <div className="flex-1 bg-gray-50 p-8 overflow-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">All Papers (1,247)</h1>
          <div className="flex gap-3">
            <input type="text" placeholder="Search papers..." className="px-4 py-2 border rounded" />
            <select className="px-4 py-2 border rounded bg-white">
              <option>All Status</option>
              <option>Published</option>
              <option>Pending</option>
              <option>Declined</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4 font-semibold">Paper Title</th>
                <th className="text-left p-4 font-semibold">Author</th>
                <th className="text-left p-4 font-semibold">University</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-left p-4 font-semibold">Views</th>
                <th className="text-left p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { title: "Machine Learning in Healthcare", author: "Dr. Jane Smith", university: "Stanford", status: "Published", views: 1245 },
                { title: "Neural Networks Research", author: "Dr. John Doe", university: "MIT", status: "Published", views: 892 },
                { title: "AI Ethics Study", author: "Dr. Sarah Johnson", university: "Oxford", status: "Pending", views: 0 },
                { title: "Quantum Computing Advances", author: "Dr. Mike Wilson", university: "Caltech", status: "Published", views: 2156 },
                { title: "Blockchain Technology", author: "Dr. Lisa Brown", university: "Harvard", status: "Declined", views: 0 }
              ].map((paper, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{paper.title}</td>
                  <td className="p-4">{paper.author}</td>
                  <td className="p-4">{paper.university}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      paper.status === 'Published' ? 'bg-green-100 text-green-700' :
                      paper.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {paper.status}
                    </span>
                  </td>
                  <td className="p-4">{paper.views}</td>
                  <td className="p-4">
                    <button className="text-blue-600 hover:underline">Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderScreen = () => {
    switch(currentScreen) {
      case 'public-home': return <PublicHome />;
      case 'public-paper': return <PublicPaper />;
      case 'dashboard-home': return <DashboardHome />;
      case 'dashboard-upload': return <DashboardUpload />;
      case 'dashboard-my-papers': return <DashboardMyPapers />;
      case 'admin-pending': return <AdminPending />;
      case 'admin-all-papers': return <AdminAllPapers />;
      default: return <PublicHome />;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="bg-gray-800 text-white p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Research Platform Wireframes</h1>
        <div className="flex gap-2">
          <select 
            value={currentScreen} 
            onChange={(e) => setCurrentScreen(e.target.value)}
            className="px-4 py-2 bg-gray-700 rounded text-sm"
          >
            {Object.entries(screens).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        {renderScreen()}
      </div>
    </div>
  );
};

export default About;