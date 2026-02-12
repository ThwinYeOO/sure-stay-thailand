import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  LogOut,
  Search,
  Filter,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import { toast } from 'sonner';

type Page = 
  | 'home' 
  | 'services/tourist-visa-extension' 
  | 'apply' 
  | 'track' 
  | 'knowledge' 
  | 'tools' 
  | 'about' 
  | 'contact' 
  | 'privacy' 
  | 'terms' 
  | 'refund' 
  | 'disclaimer' 
  | 'admin';

interface AdminDashboardProps {
  navigate: (page: Page) => void;
}

// Mock data
const mockApplications = [
  { id: 'ST-2026-001234', name: 'John Doe', email: 'john@example.com', status: 'reviewing', date: '2026-02-10', service: 'Standard', amount: 4500 },
  { id: 'ST-2026-001235', name: 'Sarah Smith', email: 'sarah@example.com', status: 'pending', date: '2026-02-11', service: 'Express', amount: 6900 },
  { id: 'ST-2026-001236', name: 'Mike Johnson', email: 'mike@example.com', status: 'submitted', date: '2026-02-09', service: 'Standard', amount: 4500 },
  { id: 'ST-2026-001237', name: 'Emily Brown', email: 'emily@example.com', status: 'completed', date: '2026-02-08', service: 'Express', amount: 6900 },
  { id: 'ST-2026-001238', name: 'David Lee', email: 'david@example.com', status: 'reviewing', date: '2026-02-11', service: 'Standard', amount: 4500 },
];

const stats = [
  { label: 'Total Applications', value: '324', change: '+12%', icon: FileText, color: 'bg-blue-50' },
  { label: 'Pending Review', value: '28', change: '+5%', icon: Clock, color: 'bg-amber-50' },
  { label: 'Completed This Month', value: '47', change: '+18%', icon: CheckCircle, color: 'bg-green-50' },
  { label: 'Revenue (THB)', value: '1.2M', change: '+15%', icon: DollarSign, color: 'bg-purple-50' },
];

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  pending: { bg: 'bg-amber-50', text: 'text-amber-600', label: 'Pending' },
  reviewing: { bg: 'bg-blue-50', text: 'text-blue-600', label: 'Reviewing' },
  submitted: { bg: 'bg-purple-50', text: 'text-purple-600', label: 'Submitted' },
  completed: { bg: 'bg-green-50', text: 'text-green-600', label: 'Completed' },
};

const AdminDashboard = ({ navigate }: AdminDashboardProps) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
    toast.info('Admin Dashboard - Demo Mode');
  }, []);

  const filteredApplications = mockApplications.filter((app) => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const SidebarItem = ({ id, label, icon: Icon }: { id: string; label: string; icon: React.ElementType }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
        activeTab === id
          ? 'bg-[#D7FF3B] text-[#111111]'
          : 'text-[#6D6D6D] hover:bg-[#F6F7F6]'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <main className="w-full min-h-screen pt-20 pb-16 bg-[#F6F7F6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="card-premium p-4 sticky top-24">
              <div className="mb-6 px-4">
                <h2
                  className="text-xl font-bold text-[#111111]"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Admin
                </h2>
                <p className="text-xs text-[#6D6D6D]">StaySure Dashboard</p>
              </div>

              <nav className="space-y-1">
                <SidebarItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
                <SidebarItem id="applications" label="Applications" icon={FileText} />
                <SidebarItem id="customers" label="Customers" icon={Users} />
                <SidebarItem id="settings" label="Settings" icon={Settings} />
              </nav>

              <div className="mt-6 pt-6 border-t border-[rgba(17,17,17,0.08)]">
                <button
                  onClick={() => navigate('home')}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-[#6D6D6D] hover:bg-[#F6F7F6] transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1
                    className="text-2xl font-bold text-[#111111]"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Dashboard
                  </h1>
                  <span className="text-sm text-[#6D6D6D]">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>

                {/* Stats Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="card-premium p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                          <stat.icon className="w-5 h-5 text-[#111111]" />
                        </div>
                        <span className="flex items-center gap-1 text-xs font-medium text-green-600">
                          {stat.change}
                          <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-[#111111]">{stat.value}</p>
                      <p className="text-sm text-[#6D6D6D]">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Recent Applications */}
                <div className="card-premium p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-[#111111]">Recent Applications</h2>
                    <button
                      onClick={() => setActiveTab('applications')}
                      className="text-sm text-[#6D6D6D] hover:text-[#111111] transition-colors"
                    >
                      View all
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-xs text-[#6D6D6D] border-b border-[rgba(17,17,17,0.08)]">
                          <th className="pb-3 font-medium">ID</th>
                          <th className="pb-3 font-medium">Customer</th>
                          <th className="pb-3 font-medium">Status</th>
                          <th className="pb-3 font-medium">Date</th>
                          <th className="pb-3 font-medium text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockApplications.slice(0, 5).map((app) => (
                          <tr key={app.id} className="border-b border-[rgba(17,17,17,0.04)] last:border-0">
                            <td className="py-3 text-sm text-[#111111]">{app.id}</td>
                            <td className="py-3 text-sm text-[#111111]">{app.name}</td>
                            <td className="py-3">
                              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[app.status].bg} ${statusColors[app.status].text}`}>
                                {statusColors[app.status].label}
                              </span>
                            </td>
                            <td className="py-3 text-sm text-[#6D6D6D]">{app.date}</td>
                            <td className="py-3 text-sm text-[#111111] text-right">
                              THB {app.amount.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="card-premium p-5 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                      </div>
                      <span className="font-medium text-[#111111]">Pending Reviews</span>
                    </div>
                    <p className="text-2xl font-bold text-[#111111]">12</p>
                    <p className="text-xs text-[#6D6D6D]">Require attention</p>
                  </div>

                  <div className="card-premium p-5 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="font-medium text-[#111111]">Today's Appointments</span>
                    </div>
                    <p className="text-2xl font-bold text-[#111111]">5</p>
                    <p className="text-xs text-[#6D6D6D]">At immigration office</p>
                  </div>

                  <div className="card-premium p-5 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium text-[#111111]">Conversion Rate</span>
                    </div>
                    <p className="text-2xl font-bold text-[#111111]">68%</p>
                    <p className="text-xs text-[#6D6D6D]">This month</p>
                  </div>
                </div>
              </div>
            )}

            {/* Applications Tab */}
            {activeTab === 'applications' && (
              <div className="space-y-6">
                <h1
                  className="text-2xl font-bold text-[#111111]"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Applications
                </h1>

                {/* Filters */}
                <div className="card-premium p-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6D6D6D]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by name or ID..."
                        className="w-full pl-10 pr-4 py-2 bg-[#F6F7F6] rounded-lg text-sm text-[#111111] outline-none focus:ring-2 focus:ring-[#D7FF3B] transition-all"
                      />
                    </div>
                    <div className="relative">
                      <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6D6D6D]" />
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="pl-10 pr-8 py-2 bg-[#F6F7F6] rounded-lg text-sm text-[#111111] outline-none focus:ring-2 focus:ring-[#D7FF3B] transition-all appearance-none"
                      >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="submitted">Submitted</option>
                        <option value="completed">Completed</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6D6D6D] pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Applications Table */}
                <div className="card-premium p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-xs text-[#6D6D6D] border-b border-[rgba(17,17,17,0.08)]">
                          <th className="pb-3 font-medium">ID</th>
                          <th className="pb-3 font-medium">Customer</th>
                          <th className="pb-3 font-medium">Email</th>
                          <th className="pb-3 font-medium">Service</th>
                          <th className="pb-3 font-medium">Status</th>
                          <th className="pb-3 font-medium">Date</th>
                          <th className="pb-3 font-medium text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredApplications.map((app) => (
                          <tr key={app.id} className="border-b border-[rgba(17,17,17,0.04)] last:border-0 hover:bg-[#F6F7F6] transition-colors">
                            <td className="py-3 text-sm text-[#111111]">{app.id}</td>
                            <td className="py-3 text-sm text-[#111111]">{app.name}</td>
                            <td className="py-3 text-sm text-[#6D6D6D]">{app.email}</td>
                            <td className="py-3 text-sm text-[#111111]">{app.service}</td>
                            <td className="py-3">
                              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[app.status].bg} ${statusColors[app.status].text}`}>
                                {statusColors[app.status].label}
                              </span>
                            </td>
                            <td className="py-3 text-sm text-[#6D6D6D]">{app.date}</td>
                            <td className="py-3 text-sm text-[#111111] text-right">
                              THB {app.amount.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredApplications.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-[#6D6D6D]">No applications found</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Other tabs placeholder */}
            {(activeTab === 'customers' || activeTab === 'settings') && (
              <div className="card-premium p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[#F6F7F6] flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-[#6D6D6D]" />
                </div>
                <h2 className="text-xl font-semibold text-[#111111] mb-2">Coming Soon</h2>
                <p className="text-[#6D6D6D]">This feature is under development.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default AdminDashboard;
