import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, FileText, ArrowRight, TrendingUp, UserCheck } from "lucide-react";
import { getContacts, getBlogs, getHireRequests } from "../api";
import { useAuth } from "../context/AuthContext";

const StatCard = ({ icon: Icon, label, value, color, to }) => (
  <Link
    to={to}
    className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center gap-4 hover:border-slate-600 transition group"
  >
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div className="flex-1">
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-white text-2xl font-bold mt-0.5">
        {value ?? "—"}
      </p>
    </div>
    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition" />
  </Link>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ contacts: null, blogs: null, hireRequests: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([getContacts(), getBlogs(1, 1), getHireRequests()]).then(
      ([contactsRes, blogsRes, hireRes]) => {
        setStats({
          contacts: contactsRes.status === "fulfilled" ? contactsRes.value.contacts?.length : "—",
          blogs: blogsRes.status === "fulfilled" ? blogsRes.value.total : "—",
          hireRequests: hireRes.status === "fulfilled" ? hireRes.value.hireRequests?.length : "—",
        });
        setLoading(false);
      }
    );
  }, []);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">
          Welcome back, {user?.name || "Admin"} 👋
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Here's what's happening with your site.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon={MessageSquare}
          label="Total Contacts"
          value={loading ? "…" : stats.contacts}
          color="bg-blue-600"
          to="/admin/contacts"
        />
        <StatCard
          icon={UserCheck}
          label="Hire Requests"
          value={loading ? "…" : stats.hireRequests}
          color="bg-violet-600"
          to="/admin/hire-requests"
        />
        <StatCard
          icon={FileText}
          label="Total Blogs"
          value={loading ? "…" : stats.blogs}
          color="bg-indigo-600"
          to="/admin/blogs"
        />
      </div>

      {/* Quick links */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          <h2 className="text-white font-semibold text-sm">Quick Actions</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/blogs/new"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            + New Blog Post
          </Link>
          <Link
            to="/admin/hire-requests"
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            View Hire Requests
          </Link>
          <Link
            to="/admin/contacts"
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            View Contacts
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
