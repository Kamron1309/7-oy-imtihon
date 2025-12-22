
import { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import { Cascader } from "antd";
import UserTable from "../../components/Table/UserTable";
import { getAllAdmins } from "../../api/admin";

const Admins = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [filteredRows, setFilteredRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<string>("all");

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const res = await getAllAdmins();

        const data = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.data)
          ? res.data.data
          : [];

        setRows(data);
        setFilteredRows(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  // 🔹 Filterlash
  useEffect(() => {
    if (status === "all") {
      setFilteredRows(rows);
    } else {
      setFilteredRows(rows.filter((item) => item.status === status));
    }
  }, [status, rows]);

  const statusOptions = [
    { value: "all", label: "Hammasi" },
    { value: "active", label: "Faol" },
    { value: "inactive", label: "Ishdan bo‘shatilgan" },
  ];

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          minHeight: "100vh",
          alignItems: "center",
          backgroundColor: "black",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, backgroundColor: "black", minHeight: "100vh", color: "#fff" }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Adminlar ro‘yxati
      </Typography>

      {/* 🔹 Ant Design Cascader */}
      <Box sx={{ mb: 3, maxWidth: 300 }}>
        <Cascader
          options={statusOptions}
          placeholder="Status tanlang"
          onChange={(value) => setStatus(value?.[0] || "all")}
        />
      </Box>

      <UserTable rows={filteredRows} />
    </Box>
  );
};

export default Admins;
