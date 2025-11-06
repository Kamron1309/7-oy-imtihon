import React from "react";
import { Layout, Menu } from "antd";
import { DashboardOutlined, MessageOutlined } from "@ant-design/icons";

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  setCurrentPage: (page: "dashboard" | "messages") => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCurrentPage }) => {
  return (
    <Sider collapsible collapsed={collapsed} className="h-screen fixed left-0">
      <div className="p-4 text-white text-center border-b border-gray-700">
        <h1 className={`font-bold ${collapsed ? "text-lg" : "text-xl"}`}>
          {collapsed ? "CRM" : "Admin CRM"}
        </h1>
      </div>

      <Menu theme="dark" mode="inline">
        <Menu.Item key="dashboard" icon={<DashboardOutlined />} onClick={() => setCurrentPage("dashboard")}>
          Dashboard
        </Menu.Item>
        <Menu.Item key="messages" icon={<MessageOutlined />} onClick={() => setCurrentPage("messages")}>
          Xabarlar
        </Menu.Item>
      </Menu>
    </Sider>
  );
};

export default Sidebar;
