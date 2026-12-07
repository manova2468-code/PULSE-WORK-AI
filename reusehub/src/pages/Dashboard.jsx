
import React from "react";
import { useOutletContext, Link } from "react-router-dom";
import { Package, ShoppingCart, Recycle, Users, ArrowUpRight, Plus } from "lucide-react";

function Dashboard() {
  const { products } = useOutletContext();

  const stats = [
    { title: "Active products", value: products.length, icon: Package, change: "+12% this month", tone: "sage" },
    { title: "Orders", value: 24, icon: ShoppingCart, change: "+4 this week", tone: "blue" },
    { title: "Items reused", value: 18, icon: Recycle, change: "36 kg CO₂ saved", tone: "gold" },
    { title: "Community", value: 120, icon: Users, change: "+8 new members", tone: "coral" }
  ];

  return (
    <div className="dashboard-page">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Monday, 7 December</span>
          <h1>Good morning, MANOVA</h1>
          <p>Here’s what is happening in your marketplace today.</p>
        </div>
        <Link to="/add-product" className="primary-button"><Plus size={18} /> Add product</Link>
      </header>

      <div className="stats-grid">

        {stats.map((item) => (
          <div key={item.title} className="stat-card">
            <div className="stat-top">
              <span className={`stat-icon ${item.tone}`}><item.icon size={20} /></span>
              <button aria-label={`Open ${item.title}`}><ArrowUpRight size={17} /></button>
            </div>
            <p>{item.title}</p>
            <h2>{item.value}</h2>
            <span className="stat-change">{item.change}</span>
          </div>
        ))}

      </div>

      <div className="dashboard-grid">
        <section className="surface-card impact-panel">
          <div>
            <span className="eyebrow">Community impact</span>
            <h2>Small actions.<br />Lasting difference.</h2>
            <p>Products listed on ReUseHub stay in use and out of landfill longer.</p>
            <Link to="/browse" className="text-link">Explore marketplace <ArrowUpRight size={16} /></Link>
          </div>
          <div className="impact-orb"><Recycle size={46} /><strong>18</strong><span>items reused</span></div>
        </section>
        <section className="surface-card activity-panel">
          <div className="panel-heading"><div><span className="eyebrow">Recent activity</span><h2>Marketplace</h2></div><button>•••</button></div>
          <div className="activity-list">
            <div><span className="activity-dot green" /><p><strong>Study table</strong> was viewed 12 times</p><small>2h</small></div>
            <div><span className="activity-dot amber" /><p><strong>New order</strong> for reusable bag</p><small>5h</small></div>
            <div><span className="activity-dot blue" /><p><strong>3 new members</strong> joined today</p><small>1d</small></div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
