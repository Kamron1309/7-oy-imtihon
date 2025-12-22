

import React from "react";
import { Card, CardContent, Typography, Grid, LinearProgress, List, ListItem, ListItemText, Box } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const salesData = [
  { day: "Du", sales: 300 },
  { day: "Se", sales: 200 },
  { day: "Ch", sales: 220 },
  { day: "Pa", sales: 350 },
  { day: "Ju", sales: 225 },
  { day: "Sh", sales: 195 },
  { day: "Ya", sales: 160 },
];

const stats = [
  { title: "Jami Studentlar", value: "1,450", icon: "🎓" },
  { title: "Faol Kurslar", value: "25", icon: "📚" },
  { title: "Oylik Daromad", value: "15.5 mln", icon: "💰" },
  { title: "Faol Guruhlar", value: "30", icon: "👥" },
];

const recentActivities = [
  "✅ Yangi student qo‘shildi",
  "💰 To‘lov qabul qilindi",
  "👥 Yangi guruh ochildi",
  "📚 Yangi kurs yaratildi",
];

const Dashboard: React.FC = () => {
  return (
    <Box sx={{ p: 4, bgcolor: "#f77272ff", minHeight: "100vh" }}>
      {/* HEADER */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          📊 Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Admin boshqaruv paneli
        </Typography>
      </Box>

      {/* STAT CARDS */}
      <Grid container spacing={3} mb={4}>
        {stats.map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ borderRadius: 3, bgcolor: "#fff", p: 2 }}>
              <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    {item.title}
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    {item.value}
                  </Typography>
                </Box>
                <Typography variant="h3">{item.icon}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* CHART + PROGRESS */}
      <Grid container spacing={3} mb={4}>
        {/* Line Chart */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ borderRadius: 3, p: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              📈 Haftalik Sotuvlar
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Grid>

        {/* Progress */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ borderRadius: 3, p: 2, height: "100%" }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              🎯 Oylik Reja
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Hozirda reja 90% bajarildi
            </Typography>
            <LinearProgress variant="determinate" value={90} sx={{ height: 12, borderRadius: 6 }} />
          </Card>
        </Grid>
      </Grid>

      {/* RECENT ACTIVITIES */}
      <Card sx={{ borderRadius: 3, p: 2 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          🕒 So‘nggi faoliyatlar
        </Typography>
        <List>
          {recentActivities.map((activity, idx) => (
            <ListItem key={idx} sx={{ py: 0.5 }}>
              <ListItemText primary={activity} />
            </ListItem>
          ))}
        </List>
      </Card>
    </Box>
  );
};

export default Dashboard;
