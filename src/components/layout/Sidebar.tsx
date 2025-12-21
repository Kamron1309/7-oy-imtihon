// // import React from 'react';
// // import { Layout, Menu } from 'antd';
// // import { useNavigate, useLocation } from 'react-router-dom';
// // import {
// //   DashboardOutlined, TeamOutlined, UserOutlined, SolutionOutlined, ReadOutlined,
// //   GroupOutlined, BookOutlined, DollarOutlined, SettingOutlined, LogoutOutlined
// // } from '@ant-design/icons';
// // import Cookies from 'js-cookie';

// // const { Sider } = Layout;

// // interface SidebarProps {
// //   collapsed: boolean;
// // }

// // const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   // Sidebar menyu elementlari
// //   const menuItems = [
// //     { key: '/', icon: <DashboardOutlined />, label: 'Asosiy' },
// //     { key: '/managers', icon: <TeamOutlined />, label: 'Menagerlar' },
// //     { key: '/admins', icon: <UserOutlined />, label: 'Adminlar' },
// //     { key: '/teachers', icon: <SolutionOutlined />, label: 'Ustozlar' },
// //     { key: '/students', icon: <ReadOutlined />, label: 'Studentlar' },
// //     { key: '/groups', icon: <GroupOutlined />, label: 'Guruhlar' },
// //     { key: '/courses', icon: <BookOutlined />, label: 'Kurslar' },
// //     { key: '/payments', icon: <DollarOutlined />, label: 'Payment' },
// //     { type: 'divider' },
// //     { key: '/settings', icon: <SettingOutlined />, label: 'Sozlamalar' },
// //     { key: '/profile', icon: <UserOutlined />, label: 'Profile' },
// //     { key: '/logout', icon: <LogoutOutlined />, label: 'Chiqish' },
// //   ];

// //   // Menu item bosilganda ishlaydigan funksiya
// //   const handleMenuClick = (key: string) => {
// //     if (key === '/logout') {
// //       Cookies.remove('token');
// //       navigate('/login');
// //     } else {
// //       navigate(key);
// //     }
// //   };

// //   return (
// //     <Sider
// //       trigger={null}
// //       collapsible
// //       collapsed={collapsed}
// //       className="h-screen fixed left-0 top-0 bottom-0"
// //       theme="dark"
// //       width={250}
// //     >
// //       {/* Logo va nom */}
// //       <div className="p-4 text-white text-center border-b border-gray-700">
// //         <h1 className={`font-bold transition-all ${collapsed ? 'text-lg' : 'text-xl'}`}>
// //           {collapsed ? 'CRM' : 'Admin CRM'}
// //         </h1>
// //       </div>

// //       {/* Sidebar menyu */}
// //       <Menu
// //         theme="dark"
// //         mode="inline"
// //         selectedKeys={[location.pathname]}
// //         // items={menuItems}
// //         className="mt-4"
// //         onClick={({ key }) => handleMenuClick(key)}
// //       />
// //     </Sider>
// //   );
// // };

// // export default Sidebar;



// import React from 'react';
// import { Layout, Menu } from 'antd';
// import { useNavigate, useLocation } from 'react-router-dom';
// import {
//   DashboardOutlined, TeamOutlined, UserOutlined, SolutionOutlined, ReadOutlined,
//   GroupOutlined, BookOutlined, DollarOutlined, SettingOutlined, LogoutOutlined
// } from '@ant-design/icons';
// import Cookies from 'js-cookie';
// import type { MenuProps } from 'antd';

// const { Sider } = Layout;

// interface SidebarProps {
//   collapsed: boolean;
// }

// const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Sidebar menyu elementlari
//   const menuItems: MenuProps['items'] = [
//     { key: '/', icon: <DashboardOutlined />, label: 'Asosiy' },
//     { key: '/managers', icon: <TeamOutlined />, label: 'Menagerlar' },
//     { key: '/admins', icon: <UserOutlined />, label: 'Adminlar' },
//     { key: '/teachers', icon: <SolutionOutlined />, label: 'Ustozlar' },
//     { key: '/students', icon: <ReadOutlined />, label: 'Studentlar' },
//     { key: '/groups', icon: <GroupOutlined />, label: 'Guruhlar' },
//     { key: '/courses', icon: <BookOutlined />, label: 'Kurslar' },
//     { key: '/payments', icon: <DollarOutlined />, label: 'Payment' },
//     { type: 'divider' },
//     { key: '/settings', icon: <SettingOutlined />, label: 'Sozlamalar' },
//     { key: '/profile', icon: <UserOutlined />, label: 'Profile' },
//     { key: '/logout', icon: <LogoutOutlined />, label: 'Chiqish' },
//   ];

//   // Menu item bosilganda ishlaydigan funksiya
//   const handleMenuClick = (key: string) => {
//     if (key === '/logout') {
//       Cookies.remove('token');
//       navigate('/login');
//     } else {
//       navigate(key);
//     }
//   };

//   return (
//     <Sider
//       trigger={null}
//       collapsible
//       collapsed={collapsed}
//       className="h-screen fixed left-0 top-0 bottom-0"
//       theme="dark"
//       width={250}
//     >
//       {/* Logo va nom */}
//       <div className="p-4 text-white text-center border-b border-gray-700">
//         <h1 className={`font-bold transition-all ${collapsed ? 'text-lg' : 'text-xl'}`}>
//           {collapsed ? 'CRM' : 'Admin CRM'}
//         </h1>
//       </div>

//       {/* Sidebar menyu */}
//       <Menu
//         theme="dark"
//         mode="inline"
//         selectedKeys={[location.pathname]}
//         items={menuItems}
//         className="mt-4"
//         onClick={({ key }) => handleMenuClick(key)}
//       />
//     </Sider>
//   );
// };

// export default Sidebar;



import { Drawer, List, ListItemButton, ListItemText, Typography, Divider, Box } from "@mui/material"; 
import { Link, useLocation } from "react-router-dom";
import HomeSharpIcon from '@mui/icons-material/HomeSharp';
import SupervisorAccountSharpIcon from '@mui/icons-material/SupervisorAccountSharp';
import FollowTheSignsSharpIcon from '@mui/icons-material/FollowTheSignsSharp';
import CoPresentSharpIcon from '@mui/icons-material/CoPresentSharp';
import PersonAddAltSharpIcon from '@mui/icons-material/PersonAddAltSharp';
import PeopleSharpIcon from '@mui/icons-material/PeopleSharp';
import MenuBookSharpIcon from '@mui/icons-material/MenuBookSharp';
import PaymentSharpIcon from '@mui/icons-material/PaymentSharp';
import SettingsSharpIcon from '@mui/icons-material/SettingsSharp';
import ExitToAppSharpIcon from '@mui/icons-material/ExitToAppSharp';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const menuItems = [
  { section: "Menu", items: [
      { text: "Asosiy", icon: <HomeSharpIcon />, path: "/" },
      { text: "Menegerlar", icon: <SupervisorAccountSharpIcon />, path: "/managers" },
      { text: "Adminlar", icon: <PersonAddAltSharpIcon />, path: "/admins" },
      { text: "Ustozlar", icon: <CoPresentSharpIcon />, path: "/teachers" },
      { text: "Studentlar", icon: <FollowTheSignsSharpIcon />, path: "/students" },
      { text: "Guruhlar", icon: <PeopleSharpIcon />, path: "/groups" },
      { text: "Kurslar", icon: <MenuBookSharpIcon />, path: "/courses" },
      { text: "Payment", icon: <PaymentSharpIcon />, path: "/payment" },
  ]},
  { section: "Boshqalar", items: [
      { text: "Sozlamalar", icon: <SettingsSharpIcon />, path: "/settings" },
      { text: "Profile", icon: <AccountCircleIcon />, path: "/profile" },
      { text: "Chiqish", icon: <ExitToAppSharpIcon />, path: "/exit" },
  ]},
];

export default function Sidebar() {
  const { pathname } = useLocation();

  return (
    <Drawer
  variant="permanent"
  sx={{
    width: 340,
    flexShrink: 0,
    "& .MuiDrawer-paper": {
      width: 300,
      bgcolor: "#000", // <--- qora fon
      color: "#FFFFFF",
      borderRight: "1px solid #333",
      padding:"20px"
    },
  }}
>
  {menuItems.map((section) => (
    <Box key={section.section} sx={{ mb: 2 }}>
        <h1>Admin CRM</h1>
        
      <Typography
        sx={{
          px: 2,
          pt: 2,
          pb: 1,
          fontWeight: "bold",
          textTransform: "uppercase",
          fontSize: 12,
          color: "#bbb", 
        }}
      >
        {section.section}
      </Typography>
      <List>
        {section.items.map((item) => (
          <ListItemButton
            key={item.text}
            component={Link}
            to={item.path}
            selected={pathname === item.path}
            sx={{
              py: "12px",
              px: 2,
              "&.Mui-selected": { bgcolor: "#222", borderRadius: "6px" }, // tanlangan element biroz qoraroq
              "&:hover": { bgcolor: "#111", borderRadius: "6px" }, // hover qoraroq
            }}
          >
            <span style={{ marginRight: 20 }}>{item.icon}</span>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
      <Divider sx={{ borderColor: "#333" }} />
    </Box>
  ))}
</Drawer>

  );
}