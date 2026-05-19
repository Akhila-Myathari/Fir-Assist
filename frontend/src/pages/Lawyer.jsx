import React, { useContext, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import { 
  LayoutDashboard, 
  Users, 
  MessageCircle, 
  FileText, 
  Newspaper, 
  Settings, 
  Search, 
  Bell, 
  User,
  Plus,
  Check,
  X,
  Send,
  Calendar,
  Clock,
  Briefcase,
  TrendingUp,
  ExternalLink,
  Phone,
  Video
} from 'lucide-react';
import { UserContext } from '../../context';

const LawyerDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const {user} = useContext(UserContext);
  const [selectedChat, setSelectedChat] = useState(null);
  const [chatMessage, setChatMessage] = useState('');
  const Navigate = useNavigate();

  // Sample data
  const stats = [
    { title: 'Active Cases', value: 24, icon: Briefcase, color: 'text-orange-400' },
    { title: 'Pending Requests', value: 8, icon: Clock, color: 'text-yellow-400' },
    { title: 'Closed Cases', value: 156, icon: Check, color: 'text-green-400' },
    { title: 'This Month', value: 12, icon: TrendingUp, color: 'text-blue-400' }
  ];

  const clientRequests = [
    { id: 1, name: 'Rajesh Kumar', caseType: 'Property Dispute', date: '2024-08-28', status: 'pending' },
    { id: 2, name: 'Priya Sharma', caseType: 'Divorce Case', date: '2024-08-27', status: 'pending' },
    { id: 3, name: 'Mohammed Ali', caseType: 'Criminal Defense', date: '2024-08-26', status: 'pending' },
    { id: 4, name: 'Sunitha Reddy', caseType: 'Corporate Law', date: '2024-08-25', status: 'pending' },
    { id: 5, name: 'Vikram Singh', caseType: 'Civil Rights', date: '2024-08-24', status: 'pending' }
  ];

  const chatList = [
    { id: 1, name: 'Rajesh Kumar', lastMessage: 'Thank you for the legal advice', time: '10:30 AM', unread: 2 },
    { id: 2, name: 'Priya Sharma', lastMessage: 'When is the next hearing?', time: '9:45 AM', unread: 0 },
    { id: 3, name: 'Mohammed Ali', lastMessage: 'I have uploaded the documents', time: 'Yesterday', unread: 1 },
    { id: 4, name: 'Sunitha Reddy', lastMessage: 'Please review the contract', time: 'Yesterday', unread: 0 }
  ];

  const chatMessages = [
    { id: 1, sender: 'client', message: 'Hello, I need help with my property dispute case', time: '10:00 AM' },
    { id: 2, sender: 'lawyer', message: 'Hello! I\'d be happy to help. Can you provide more details about the property dispute?', time: '10:05 AM' },
    { id: 3, sender: 'client', message: 'My neighbor is claiming part of my land. I have all the documents.', time: '10:07 AM' },
    { id: 4, sender: 'lawyer', message: 'Please upload the property documents and survey records. I\'ll review them and get back to you.', time: '10:10 AM' },
    { id: 5, sender: 'client', message: 'Thank you for the legal advice', time: '10:30 AM' }
  ];

  const newsArticles = [
    {
      id: 1,
      image: 'https://static.toiimg.com/thumb/msid-125341046,width-1070,height-580,imgsize-1002396,resizemode-75,overlay-toi_sw,pt-32,y_pad-500/photo.jpg',
      headline: 'Supreme Court Rules on Digital Privacy Rights',
      description: 'The Supreme Court has issued a landmark ruling on digital privacy rights, establishing new precedents for data protection laws.',
      link: '#',
      date: '2024-08-28'
    },
    {
      id: 2,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1ul5n3AydlDp3-fy0NsHxYFJn8SIH3WWMNw&s',
      headline: 'New Employment Law Amendments Come Into Effect',
      description: 'Major changes to employment law that every corporate lawyer should be aware of, including updated worker protection clauses.',
      link: '#',
      date: '2024-08-27'
    },
    {
      id: 3,
      image: 'https://www.livelaw.in/h-upload/2023/03/03/750x450_461780-vc-hearing-and-kerala-hc.webps',
      headline: 'High Court Introduces Digital Case Filing System',
      description: 'The High Court has launched a new digital filing system to streamline legal proceedings and reduce paperwork.',
      link: '#',
      date: '2024-08-26'
    }
  ];

  const caseStages = ['Case Filed', 'Evidence Collection', 'Court Hearing', 'Judgment', 'Case Closed'];
  const [currentStage, setCurrentStage] = useState(2);

  const handleAcceptRequest = (id) => {
    toast.success(`Request ${id} accepted!`);
  };

  const handleRejectRequest = (id) => {
    toast.error(`Request ${id} rejected!`);
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      toast.success(`Message sent: ${chatMessage}`);
      setChatMessage('');
    }
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'chat', label:'Chat', icon:MessageCircle },
    { id: 'news', label: 'Legal News', icon: Newspaper }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      {/* Sidebar */}
      <div className="w-64 bg-black border-r border-gray-600 flex flex-col">
        <div className="p-6 border-b border-gray-600">
          <h1 className="text-2xl font-bold text-orange-400">⚖️ LawAware</h1>
          <p className="text-gray-400 text-sm">Lawyer Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4">
          {sidebarItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg mb-2 transition-colors ${
                  activeTab === item.id
                    ? 'bg-orange-600 text-black'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <IconComponent size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="bg-black border-b border-gray-600 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search cases, clients..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-400 hover:text-orange-400">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 bg-orange-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
              </button>
              <div className="flex items-center space-x-2 bg-gray-800 rounded-lg p-2">
                <User className="text-orange-400" size={20} />
                <span className="text-sm">Adv. {user?.username}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div>
              <div className="mb-8 bg-gradient-to-r from-orange-600 to-orange-700 rounded-lg p-6 text-black">
                <h2 className="text-3xl font-bold mb-2">Welcome back, Adv. {user?.username}!</h2>
                <p className="text-lg">You have 8 pending requests and 24 active cases to manage today.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <div key={index} className="bg-gray-800 p-6 rounded-lg border border-gray-600">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-sm">{stat.title}</p>
                          <p className="text-3xl font-bold text-white">{stat.value}</p>
                        </div>
                        <IconComponent className={stat.color} size={32} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div>
             {Navigate('/law')}
              </div>
          )}
          

          
          {/* Legal News */}
          {activeTab === 'news' && (
            <div>
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Legal News</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {newsArticles.map((article) => (
                  <div key={article.id} className="bg-gray-800 rounded-lg border border-gray-600 overflow-hidden hover:border-orange-500 transition-colors">
                    <img
                      src={article.image}
                      alt={article.headline}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-white mb-2 line-clamp-2">{article.headline}</h3>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-3">{article.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{article.date}</span>
                        <a
                          href={article.link}
                          className="text-orange-400 hover:text-orange-300 text-sm flex items-center space-x-1"
                        >
                          <span>Read More</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div>
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Settings</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-800 p-6 rounded-lg border border-gray-600">
                  <h3 className="text-xl font-semibold text-white mb-4">Profile Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-orange-400 mb-2">Name</label>
                      <input
                        type="text"
                        defaultValue="Adv. John Doe"
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-orange-400 mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue="john.doe@lawaware.com"
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-orange-400 mb-2">Specialization</label>
                      <input
                        type="text"
                        defaultValue="Criminal Law"
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-800 p-6 rounded-lg border border-gray-600">
                  <h3 className="text-xl font-semibold text-white mb-4">Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-white">Email Notifications</span>
                      <div className="w-12 h-6 bg-orange-600 rounded-full p-1">
                        <div className="w-4 h-4 bg-black rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white">SMS Notifications</span>
                      <div className="w-12 h-6 bg-gray-600 rounded-full p-1">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white">Push Notifications</span>
                      <div className="w-12 h-6 bg-orange-600 rounded-full p-1">
                        <div className="w-4 h-4 bg-black rounded-full ml-auto"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default LawyerDashboard;