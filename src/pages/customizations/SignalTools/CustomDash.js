import React, { useState } from 'react';
import './Customdash.css';

// Dummy Components for now
const ComponentOne = () => <div className="dash-content"><h3>Market Overview</h3><p>Live trading charts would load here...</p></div>;
const ComponentTwo = () => <div className="dash-content"><h3>Open Positions</h3><p>Your current active trades...</p></div>;
const ComponentThree = () => <div className="dash-content"><h3>Order History</h3><p>Review your past performance...</p></div>;
const ComponentFour = () => <div className="dash-content"><h3>Wallet & Funds</h3><p>Manage your Deriv deposits...</p></div>;
const ComponentFive = () => <div className="dash-content"><h3>Settings</h3><p>Account and API configurations...</p></div>;

const CustomDash = () => {
    const [activeTab, setActiveTab] = useState('market');

    const tabs = [
        { id: 'oracle', label: 'The Oracle', component: <ComponentOne /> },
        { id: 'elite', label: 'Elite Flow', component: <ComponentTwo /> },
        { id: 'hedge', label: 'Over5/Under4', component: <ComponentThree /> },
        { id: 'updown', label: 'Up/Down', component: <ComponentFour /> },
        { id: 'evenodd', label: 'Even/Odd', component: <ComponentFive /> },
    ];

    return (
        <div className='dash-container'>
            {/* Scrollable Tab Bar */}
            <div className='tab-wrapper'>
                <div className='tab-scroll-container'>
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Dynamic Content Area */}
            <div className='tab-view-area'>
                {tabs.find(t => t.id === activeTab)?.component}
            </div>
        </div>
    );
};

export default CustomDash;