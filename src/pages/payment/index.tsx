
import { useEffect, useState } from "react";
import { Table, Typography, Tag, Spin, Card, Empty } from "antd";
import { getPayments } from "../../api/payments";

const { Title } = Typography;

const Payments = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await getPayments();
        setPayments(res || []);
      } catch (err) {
        console.error("Xatolik:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const columns = [
    {
      title: "Talaba",
      dataIndex: "student_name",
      key: "student_name",
      render: (text: string) => text || "-",
    },
    {
      title: "Kurs",
      dataIndex: "course_name",
      key: "course_name",
      render: (text: string) => text || "-",
    },
    {
      title: "Summa",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) =>
        amount ? `${amount.toLocaleString()} so‘m` : "-",
    },
    {
      title: "To‘lov turi",
      dataIndex: "type",
      key: "type",
      render: (text: string) => text || "-",
    },
    {
      title: "Sana",
      dataIndex: "date",
      key: "date",
      render: (date: string) =>
        date ? new Date(date).toLocaleDateString("uz-UZ") : "-",
    },
    {
      title: "Holat",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        if (status === "success") return <Tag color="green">Muvaffaqiyatli</Tag>;
        if (status === "pending") return <Tag color="orange">Kutilmoqda</Tag>;
        if (status === "failed") return <Tag color="red">Bekor qilingan</Tag>;
        return <Tag>Maʼlum emas</Tag>;
      },
    },
  ];

  return (
    <Card>
      <Title level={4}>To‘lovlar ro‘yxati</Title>

      {loading ? (
        <div style={{ textAlign: "center", padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : payments.length === 0 ? (
        <Empty description="To‘lovlar mavjud emas" />
      ) : (
        <Table
          columns={columns}
          dataSource={payments}
          rowKey={(record, index) => index}
          pagination={{ pageSize: 8 }}
        />
      )}
    </Card>
  );
};

export default Payments;
