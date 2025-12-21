// import React, { useState } from 'react';
// import './AdminCRM.css';

// interface MenuItem {
//   id: string;
//   label: string;
//   active: boolean;
// }

// const AdminCRM: React.FC = () => {
//   const [menuItems, setMenuItems] = useState<MenuItem[]>([
//     { id: 'asosiy', label: 'Asosiy', active: true },
//     { id: 'menagerlar', label: 'Menagerlar', active: false },
//     { id: 'adminlar', label: 'Adminlar', active: false },
//     { id: 'ustozlar', label: 'Ustozlar', active: false },
//     { id: 'studentlar', label: 'Studentlar', active: false },
//     { id: 'guruhlar', label: 'Guruhlar', active: false },
//     { id: 'kurslar', label: 'Kurslar', active: false },
//     { id: 'payment', label: 'Payment', active: false },
//   ]);

//   const [otherItems, setOtherItems] = useState<MenuItem[]>([
//     { id: 'sozlamalar', label: 'Sozlamalar', active: false },
//     { id: 'profile', label: 'Profile', active: false },
//     { id: 'chiqish', label: 'Chiqish', active: false },
//   ]);

//   const handleMenuClick = (id: string) => {
//     const updatedMenuItems = menuItems.map(item => ({
//       ...item,
//       active: item.id === id
//     }));
//     setMenuItems(updatedMenuItems);
    
//     const updatedOtherItems = otherItems.map(item => ({
//       ...item,
//       active: false
//     }));
//     setOtherItems(updatedOtherItems);
//   };

//   const handleOtherClick = (id: string) => {
//     const updatedOtherItems = otherItems.map(item => ({
//       ...item,
//       active: item.id === id
//     }));
//     setOtherItems(updatedOtherItems);
    
//     const updatedMenuItems = menuItems.map(item => ({
//       ...item,
//       active: false
//     }));
//     setMenuItems(updatedMenuItems);
//   };

//   return (
//     <div className="admin-crm">
//       <div className="sidebar">
//         <div className="logo">
//           <h1>Admin CRM</h1>
//         </div>
        
//         <div className="menu-section">
//           <h2>Menu</h2>
//           <ul>
//             {menuItems.map(item => (
//               <li 
//                 key={item.id} 
//                 className={item.active ? 'active' : ''}
//                 onClick={() => handleMenuClick(item.id)}
//               >
//                 <span className={`checkbox ${item.active ? 'checked' : ''}`}>
//                   {item.active ? '✓' : ''}
//                 </span>
//                 {item.label}
//               </li>
//             ))}
//           </ul>
//         </div>
        
//         <div className="menu-section">
//           <h2>Boshgalar</h2>
//           <ul>
//             {otherItems.map(item => (
//               <li 
//                 key={item.id} 
//                 className={item.active ? 'active' : ''}
//                 onClick={() => handleOtherClick(item.id)}
//               >
//                 <span className={`checkbox ${item.active ? 'checked' : ''}`}>
//                   {item.active ? '✓' : ''}
//                 </span>
//                 {item.label}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
      
//       <div className="main-content">
//         <div className="content-header">
//           <h2>Asosiy</h2>
//           <h1>Dashboard</h1>
//         </div>
        
//         <div className="dashboard-content">
//           <div className="stats-grid">
//             <div className="stat-card">
//               <h3>Jami Foydalanuvchilar</h3>
//               <p className="stat-number">1,248</p>
//             </div>
//             <div className="stat-card">
//               <h3>Aktiv Kurslar</h3>
//               <p className="stat-number">24</p>
//             </div>
//             <div className="stat-card">
//               <h3>Faol O'quvchilar</h3>
//               <p className="stat-number">892</p>
//             </div>
//             <div className="stat-card">
//               <h3>Oylik Daromad</h3>
//               <p className="stat-number">12,450,000 UZS</p>
//             </div>
//           </div>
          
//           <div className="recent-activities">
//             <h3>So'nggi Faoliyatlar</h3>
//             <ul>
//               <li>Yangi o'quvchi qo'shildi - Azizbek</li>
//               <li>To'lov qabul qilindi - 1,200,000 UZS</li>
//               <li>Yangi guruh ochildi - Frontend 15</li>
//               <li>Dars rejasi yangilandi</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminCRM;


// AdminCRM.tsx - Yangilangan versiya
import React, { useState } from 'react';
import './AdminCRM.css';

interface MenuItem {
  id: string;
  label: string;
  active: boolean;
  icon?: string;
}

const AdminCRM: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: 'asosiy', label: 'Asosiy', active: true, icon: '📊' },
    { id: 'menagerlar', label: 'Menagerlar', active: false, icon: '👨‍💼' },
    { id: 'adminlar', label: 'Adminlar', active: false, icon: '🔧' },
    { id: 'ustozlar', label: 'Ustozlar', active: false, icon: '👨‍🏫' },
    { id: 'studentlar', label: 'Studentlar', active: false, icon: '🎓' },
    { id: 'guruhlar', label: 'Guruhlar', active: false, icon: '👥' },
    { id: 'kurslar', label: 'Kurslar', active: false, icon: '📚' },
    { id: 'payment', label: 'Payment', active: false, icon: '💳' },
  ]);

  const [otherItems, setOtherItems] = useState<MenuItem[]>([
    { id: 'sozlamalar', label: 'Sozlamalar', active: false, icon: '⚙️' },
    { id: 'profile', label: 'Profile', active: false, icon: '👤' },
    { id: 'chiqish', label: 'Chiqish', active: false, icon: '🚪' },
  ]);

  const handleMenuClick = (id: string) => {
    const updatedMenuItems = menuItems.map(item => ({
      ...item,
      active: item.id === id
    }));
    setMenuItems(updatedMenuItems);
    
    const updatedOtherItems = otherItems.map(item => ({
      ...item,
      active: false
    }));
    setOtherItems(updatedOtherItems);
  };

  const handleOtherClick = (id: string) => {
    const updatedOtherItems = otherItems.map(item => ({
      ...item,
      active: item.id === id
    }));
    setOtherItems(updatedOtherItems);
    
    const updatedMenuItems = menuItems.map(item => ({
      ...item,
      active: false
    }));
    setMenuItems(updatedMenuItems);
  };

  // Get active menu item
  const activeMenuItem = menuItems.find(item => item.active) || otherItems.find(item => item.active);
  const activeMenuId = activeMenuItem ? activeMenuItem.id : 'asosiy';

  // Dashboard component
  const Dashboard = () => {
    return (
      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Jami Foydalanuvchilar</h3>
            <p className="stat-number">1,248</p>
            <div className="stat-trend">↗️ +12% o'tgan oydan</div>
          </div>
          <div className="stat-card">
            <h3>Aktiv Kurslar</h3>
            <p className="stat-number">24</p>
            <div className="stat-trend">↗️ +3 yangi</div>
          </div>
          <div className="stat-card">
            <h3>Faol O'quvchilar</h3>
            <p className="stat-number">892</p>
            <div className="stat-trend">↗️ +8% faollik</div>
          </div>
          <div className="stat-card">
            <h3>Oylik Daromad</h3>
            <p className="stat-number">12,450,000 UZS</p>
            <div className="stat-trend">↗️ +15% o'sish</div>
          </div>
        </div>
        
        <div className="content-grid">
          <div className="recent-activities">
            <h3>📈 So'nggi Faoliyatlar</h3>
            <ul>
              <li>✅ Yangi o'quvchi qo'shildi - Azizbek</li>
              <li>💰 To'lov qabul qilindi - 1,200,000 UZS</li>
              <li>👥 Yangi guruh ochildi - Frontend 15</li>
              <li>📝 Dars rejasi yangilandi</li>
              <li>🎯 Yangi kurs qo'shildi - React Native</li>
              <li>👨‍🏫 Ustoz tayinlandi - John Doe</li>
            </ul>
          </div>
          
          <div className="quick-actions">
            <h3>🚀 Tezkor Amallar</h3>
            <div className="actions-grid">
              <button className="action-btn">➕ Yangi Student</button>
              <button className="action-btn">💰 To'lov Qabul</button>
              <button className="action-btn">👥 Guruh Yaratish</button>
              <button className="action-btn">📊 Hisobot</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render content based on active menu
  const renderContent = () => {
    switch(activeMenuId) {
      case 'asosiy':
        return <Dashboard />;
      case 'menagerlar':
        return (
          <div className="content-section">
            <h2>👨‍💼 Menagerlar Boshqaruvi</h2>
            <p>Bu yerda menagerlar ro'yxati va ularni boshqarish imkoniyatlari mavjud.</p>
            <div className="table-placeholder">
              <p>📋 Menagerlar jadvali bu yerda ko'rsatiladi</p>
            </div>
          </div>
        );
      case 'adminlar':
        return (
          <div className="content-section">
            <h2>🔧 Adminlar Boshqaruvi</h2>
            <p>Bu yerda adminlar ro'yxati va ularga ruxsatlar berish imkoniyati.</p>
            <div className="table-placeholder">
              <p>👥 Adminlar ro'yxati</p>
            </div>
          </div>
        );
      case 'studentlar':
        return (
          <div className="content-section">
            <h2>🎓 Studentlar Boshqaruvi</h2>
            <p>Bu yerda barcha studentlar ro'yxati, ularning progressi va to'lovlari.</p>
            <div className="table-placeholder">
              <p>📊 Studentlar ma'lumotlari</p>
            </div>
          </div>
        );
      case 'guruhlar':
        return (
          <div className="content-section">
            <h2>👥 Guruhlar Boshqaruvi</h2>
            <p>Bu yerda barcha o'quv guruhlari va ularning tarkibi.</p>
            <div className="table-placeholder">
              <p>📚 Guruhlar ro'yxati</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="admin-crm">
      <div className="sidebar">
        <div className="logo">
          <h1>🎯 Admin CRM</h1>
        </div>
        
        <div className="menu-section">
          <h2>📋 Asosiy Menu</h2>
          <ul>
            {menuItems.map(item => (
              <li 
                key={item.id} 
                className={item.active ? 'active' : ''}
                onClick={() => handleMenuClick(item.id)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className={`checkbox ${item.active ? 'checked' : ''}`}>
                  {item.active ? '✓' : ''}
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="menu-section">
          <h2>🔧 Boshqalar</h2>
          <ul>
            {otherItems.map(item => (
              <li 
                key={item.id} 
                className={item.active ? 'active' : ''}
                onClick={() => handleOtherClick(item.id)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className={`checkbox ${item.active ? 'checked' : ''}`}>
                  {item.active ? '✓' : ''}
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="main-content">
        <div className="content-header">
          <h2>{activeMenuItem?.icon} {activeMenuItem?.label || 'Asosiy'}</h2>
          <h1>Boshqaruv Paneli</h1>
        </div>
        
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminCRM;