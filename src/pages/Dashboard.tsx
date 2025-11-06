// import React from "react";
// import { Card, Row, Col, Statistic, Table, Button } from "antd";
// import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

// const Dashboard: React.FC = () => {
//   const statsData = [
//     {
//       title: "Jami Studentlar",
//       value: 1245,
//       precision: 0,
//       valueStyle: { color: "#3f8600" },
//       prefix: <ArrowUpOutlined />,
//       suffix: " ta",
//     },
//     {
//       title: "Faol Guruhlar",
//       value: 24,
//       precision: 0,
//       valueStyle: { color: "#cf1322" },
//       prefix: <ArrowDownOutlined />,
//       suffix: " ta",
//     },
//     {
//       title: "Oylik Daromad",
//       value: 45678,
//       precision: 2,
//       valueStyle: { color: "#3f8600" },
//       prefix: "$",
//     },
//     {
//       title: "Yangi Arizalar",
//       value: 12,
//       precision: 0,
//       valueStyle: { color: "#1890ff" },
//     },
//   ];

//   const recentStudentsColumns = [
//     {
//       title: "Ism",
//       dataIndex: "name",
//       key: "name",
//     },
//     {
//       title: "Guruh",
//       dataIndex: "group",
//       key: "group",
//     },
//     {
//       title: "Kurs",
//       dataIndex: "course",
//       key: "course",
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       key: "status",
//     },
//   ];

//   const recentStudentsData = [
//     {
//       key: "1",
//       name: "Ali Valiyev",
//       group: "React-101",
//       course: "React JS",
//       status: "Faol",
//     },
//     {
//       key: "2",
//       name: "Zarina Qodirova",
//       group: "Node-202",
//       course: "Node.js",
//       status: "Faol",
//     },
//     {
//       key: "3",
//       name: "Javohir Tursunov",
//       group: "UI-Design",
//       course: "Figma Design",
//       status: "Kutilmoqda",
//     },
//   ];

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold mb-6">📊 Asosiy Dashboard</h1>

//       {/* Statistik kartalar */}
//       <Row gutter={[16, 16]} className="mb-8">
//         {statsData.map((stat, index) => (
//           <Col xs={24} sm={12} md={12} lg={6} key={index}>
//             <Card bordered={false} className="shadow-md rounded-xl">
//               <Statistic
//                 title={stat.title}
//                 value={stat.value}
//                 precision={stat.precision}
//                 valueStyle={stat.valueStyle}
//                 prefix={stat.prefix}
//                 suffix={stat.suffix}
//               />
//             </Card>
//           </Col>
//         ))}
//       </Row>

//       {/* Jadval va amallar */}
//       <Row gutter={16}>
//         <Col xs={24} md={14}>
//           <Card
//             title="🧑‍🎓 So‘nggi qo‘shilgan studentlar"
//             bordered={false}
//             className="shadow-md rounded-xl"
//           >
//             <Table
//               columns={recentStudentsColumns}
//               dataSource={recentStudentsData}
//               pagination={false}
//               size="small"
//               bordered
//             />
//           </Card>
//         </Col>

//         <Col xs={24} md={10}>
//           <Card
//             title="⚙️ Tezkor amallar"
//             bordered={false}
//             className="shadow-md rounded-xl"
//           >
//             <div className="flex flex-col gap-3">
//               <Button type="primary" block>
//                 + Yangi Student Qo‘shish
//               </Button>
//               <Button block>+ Guruh Yaratish</Button>
//               <Button block>📄 Hisobot Olish</Button>
//             </div>
//           </Card>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default Dashboard;



import React from "react";
import { Card, Row, Col, Statistic, Table, Button } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

const Dashboard: React.FC = () => {
  // Statistik ma'lumotlar
  const statsData = [
    {
      title: "Jami Studentlar",
      value: 1245,
      precision: 0,
      valueStyle: { color: "#3f8600" },
      prefix: <ArrowUpOutlined />,
      suffix: " ta",
    },
    {
      title: "Faol Guruhlar",
      value: 24,
      precision: 0,
      valueStyle: { color: "#cf1322" },
      prefix: <ArrowDownOutlined />,
      suffix: " ta",
    },
    {
      title: "Oylik Daromad",
      value: 45678,
      precision: 2,
      valueStyle: { color: "#3f8600" },
      prefix: "$",
    },
    {
      title: "Yangi Arizalar",
      value: 12,
      precision: 0,
      valueStyle: { color: "#1890ff" },
    },
  ];

  // So'nggi qo'shilgan studentlar jadvali
  const recentStudentsColumns = [
    { title: "Ism", dataIndex: "name", key: "name" },
    { title: "Guruh", dataIndex: "group", key: "group" },
    { title: "Kurs", dataIndex: "course", key: "course" },
    { title: "Status", dataIndex: "status", key: "status" },
  ];

  const recentStudentsData = [
    { key: "1", name: "Ali Valiyev", group: "React-101", course: "React JS", status: "Faol" },
    { key: "2", name: "Zarina Qodirova", group: "Node-202", course: "Node.js", status: "Faol" },
    { key: "3", name: "Javohir Tursunov", group: "UI-Design", course: "Figma Design", status: "Kutilmoqda" },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">📊 Asosiy Dashboard</h1>

      {/* Statistik kartalar */}
      <Row gutter={[16, 16]} className="mb-8">
        {statsData.map((stat, index) => (
          <Col xs={24} sm={12} md={12} lg={6} key={index}>
            <Card bordered={false} className="shadow-md rounded-xl">
              <Statistic
                title={stat.title}
                value={stat.value}
                precision={stat.precision}
                valueStyle={stat.valueStyle}
                prefix={stat.prefix}
                suffix={stat.suffix}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Jadval va tezkor amallar */}
      <Row gutter={16}>
        <Col xs={24} md={14}>
          <Card title="🧑‍🎓 So‘nggi qo‘shilgan studentlar" bordered={false} className="shadow-md rounded-xl">
            <Table
              columns={recentStudentsColumns}
              dataSource={recentStudentsData}
              pagination={false}
              size="small"
              bordered
            />
          </Card>
        </Col>

        <Col xs={24} md={10}>
          <Card title="⚙️ Tezkor amallar" bordered={false} className="shadow-md rounded-xl">
            <div className="flex flex-col gap-3">
              <Button type="primary" block>
                + Yangi Student Qo‘shish
              </Button>
              <Button block>+ Guruh Yaratish</Button>
              <Button block>📄 Hisobot Olish</Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
