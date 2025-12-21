// import { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   CircularProgress,
//   IconButton,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
// } from "@mui/material";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import { getAllGroups } from "../../api/groups";
// import { useThemeMode } from "../../context/ThemeContext";

// const Groups = () => {
//   const [groups, setGroups] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { mode } = useThemeMode();

//   useEffect(() => {
//     const fetchGroups = async () => {
//       try {
//         const res = await getAllGroups();
//         setGroups(res?.data || []);
//       } catch (err) {
//         console.error("Gruhlarni olishda xatolik:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchGroups();
//   }, []);

//   if (loading) {
//     return (
//       <Box sx={{ display: "flex", justifyContent: "center", mt: 5, }}>
//         <CircularProgress sx={{ color:"green"}} />
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography
//         variant="h5"
//         sx={{
//           mb: 3,
//           fontWeight: "bold",
//           color: mode === "dark" ? "#fff" : "#222",
//         }}
//       >
//         Guruhlar ro‘yxati
//       </Typography>

//       <Table
//         sx={{
//           backgroundColor: mode === "dark" ? "#121212" : "#fff",
//           borderRadius: "12px",
//           overflow: "hidden",
//         }}
//       >
//         <TableHead>
//           <TableRow>
//             {[
//               "No",
//               "Guruh nomi",
//               "Ustoz",
//               "O‘quvchilar soni",
//               "Boshlangan vaqti",
//               "Tugagan vaqti",
//               "Amallar",
//             ].map((title) => (
//               <TableCell
//                 key={title}
//                 sx={{
//                   color: mode === "dark" ? "#ccc" : "#333",
//                   fontWeight: "bold",
//                   borderBottom: "1px solid #444",
//                 }}
//               >
//                 {title}
//               </TableCell>
//             ))}
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {groups.map((group, index) => (
//             <TableRow key={group.id}>
//               <TableCell>{index + 1}</TableCell>
//               <TableCell>{group.title || "-"}</TableCell>
//               <TableCell>
//                 {group.teacher?.fullName || "Ustoz belgilanmagan"}
//               </TableCell>
//               <TableCell>{group.studentCount ?? 0}</TableCell>
//               <TableCell>
//                 {group.startTime
//                   ? new Date(group.startTime).toLocaleString()
//                   : "-"}
//               </TableCell>
//               <TableCell>
//                 {group.endTime
//                   ? new Date(group.endTime).toLocaleString()
//                   : "Davom etmoqda"}
//               </TableCell>
//               <TableCell>
//                 <IconButton>
//                   <MoreVertIcon
//                     sx={{ color: mode === "dark" ? "#fff" : "#000" }}
//                   />
//                 </IconButton>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </Box>
//   );
// };

// export default Groups;



import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  IconButton,
  Chip,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { getAllGroups } from "../../api/groups";
import { useThemeMode } from "../../context/ThemeContext";

const Groups = () => {
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { mode } = useThemeMode();

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await getAllGroups();
        setGroups(res?.data || []);
      } catch (err) {
        console.error("Gruhlarni olishda xatolik:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGroups();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress sx={{ color: "green" }} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography
        variant="h4"
        sx={{
          mb: 4,
          fontWeight: "bold",
          color: mode === "dark" ? "#fff" : "#222",
        }}
      >
        📚 Guruhlar ro‘yxati
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 3,
        }}
      >
        {groups.map((group, index) => {
          const isOngoing = !group.endTime || new Date(group.endTime) > new Date();
          return (
            <Card
              key={group.id}
              sx={{
                backgroundColor: mode === "dark" ? "#1e1e1e" : "#fff",
                color: mode === "dark" ? "#fff" : "#000",
                borderRadius: 3,
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                position: "relative",
                "&:hover": { transform: "translateY(-3px)", boxShadow: "0 10px 20px rgba(0,0,0,0.2)" },
                transition: "all 0.3s ease",
              }}
            >
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {group.title || "Noma’lum guruh"}
                  </Typography>
                  <IconButton size="small">
                    <MoreVertIcon sx={{ color: mode === "dark" ? "#fff" : "#000" }} />
                  </IconButton>
                </Box>

                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  Ustoz: {group.teacher?.fullName || "Belgilanmagan"}
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  O‘quvchilar: {group.studentCount ?? 0}
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  Boshlangan:{" "}
                  {group.startTime ? new Date(group.startTime).toLocaleString() : "-"}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Tugagan:{" "}
                  {group.endTime
                    ? new Date(group.endTime).toLocaleString()
                    : "Davom etmoqda"}
                </Typography>

                <Chip
                  label={isOngoing ? "Davom etmoqda" : "Tugatildi"}
                  color={isOngoing ? "success" : "default"}
                  size="small"
                />

                <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2, gap: 1 }}>
                  <IconButton size="small" color="primary">
                    <EditIcon />
                  </IconButton>
                  <IconButton size="small" color="error">
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default Groups;
