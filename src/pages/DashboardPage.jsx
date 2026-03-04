import React, { useState, useEffect } from 'react';
import { Users, CreditCard, Shield, LogOut } from 'lucide-react';
import { API_BASE_URL } from '../config';

const DashboardPage = ({ user, onLogout }) => {
  const [stats, setStats] = useState({ activeMembers: '--', transactionsToday: '--', insurancePartners: '--' });
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard`, {
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data.stats || { activeMembers: '120', transactionsToday: '54', insurancePartners: '18' });
        setActivities(data.recentActivity || getDefaultActivities());
      } else {
        setStats({ activeMembers: '120', transactionsToday: '54', insurancePartners: '18' });
        setActivities(getDefaultActivities());
      }
    } catch (err) {
      setStats({ activeMembers: '120', transactionsToday: '54', insurancePartners: '18' });
      setActivities(getDefaultActivities());
    } finally {
      setLoading(false);
    }
  };

  const getDefaultActivities = () => [
    { type: 'payment', title: 'Payment Successful', description: 'Premium payment for January 2026', amount: '$150.00', status: 'completed' },
    { type: 'policy', title: 'Policy Updated', description: 'Your coverage has been extended', status: 'active' }
  ];

  const getActivityIcon = (type) => {
    const icons = { payment: '✅', policy: '📄', reminder: '🔔', claim: '🏥' };
    return icons[type] || '📋';
  };

  const getStatusColor = (status) => {
    const colors = { completed: 'text-emerald-600', active: 'text-blue-600', pending: 'text-amber-600', failed: 'text-red-600' };
    return colors[status?.toLowerCase()] || 'text-emerald-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="2.jpeg" alt="PAYG Logo" className="h-10 w-10 object-contain" />
              <span className="text-2xl font-bold text-emerald-700">PAYG</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-semibold transition-colors">Dashboard</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-semibold transition-colors">Payments</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-semibold transition-colors">Coverage</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-semibold transition-colors">Support</a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-semibold">{user.username}</span>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full font-semibold text-gray-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">
          Welcome Back, <span className="text-emerald-600">{user.username}</span>! 👋
        </h2>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-600">{stats.activeMembers}</div>
                <div className="text-gray-600 font-medium">Active Members</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">{stats.transactionsToday}</div>
                <div className="text-gray-600 font-medium">Transactions Today</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-600">{stats.insurancePartners}</div>
                <div className="text-gray-600 font-medium">Insurance Partners</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {activities.map((activity, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{getActivityIcon(activity.type)}</div>
                    <div>
                      <div className="font-bold text-gray-900 text-lg">{activity.title}</div>
                      <div className="text-gray-600">{activity.description}</div>
                    </div>
                  </div>
                  <div className={`font-bold text-lg ${getStatusColor(activity.status)}`}>
                    {activity.amount || activity.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: '💰', label: 'Make Payment', color: 'emerald' },
              { icon: '📋', label: 'View Coverage', color: 'blue' },
              { icon: '📥', label: 'Download Statement', color: 'amber' },
              { icon: '💬', label: 'Contact Support', color: 'emerald' }
            ].map((action, i) => (
              <button
                key={i}
                className="bg-white rounded-2xl shadow-md p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all text-center group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{action.icon}</div>
                <div className="font-bold text-gray-900">{action.label}</div>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
