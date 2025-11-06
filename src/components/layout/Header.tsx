import React from "react";
import { Layout, Button, Avatar, Dropdown } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined, SettingOutlined, LogoutOutlined } from "@ant-design/icons";

const { Header } = Layout;

interface AppHeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({ collapsed, setCollapsed }) => {
  const userMenuItems = [
    { key: "1", icon: <UserOutlined />, label: "Profile" },
    { key: "2", icon: <SettingOutlined />, label: "Sozlamalar" },
    { type: "divider" },
    { key: "3", icon: <LogoutOutlined />, label: "Chiqish" },
  ];

  return (
    <Header className="bg-white shadow-sm flex items-center justify-between px-4">
      <div className="flex items-center">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          className="text-lg"
        />
        <span className="text-xl font-semibold ml-4">Dashboard</span>
      </div>

      <div className="flex items-center space-x-4">
        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
          <div className="flex items-center cursor-pointer">
            <Avatar icon={<UserOutlined />} className="mr-2" />
            <span className="hidden md:inline">Admin User</span>
          </div>
        </Dropdown>
      </div>
    </Header>
  );
};

export default AppHeader;
