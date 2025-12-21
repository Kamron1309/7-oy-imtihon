// import React from "react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
// } from "@mui/material";

// interface UserTableProps {
//   rows: any[];
// }

// const UserTable: React.FC<UserTableProps> = ({ rows }) => {
//   if (!Array.isArray(rows)) {
//     console.error("rows massiv emas:", rows);
//     return <div>Xatoli ---- notori ma’lumoti formati oka</div>;
//   }

//   return (
//     <TableContainer component={Paper} >
//       <Table>
//         <TableHead>
//           <TableRow>
//             <TableCell sx={{  }}>Ism</TableCell>
//             <TableCell sx={{  }}>Familiya</TableCell>
//             <TableCell sx={{  }}>Email</TableCell>
//             <TableCell sx={{  }}>Rol</TableCell>
//             <TableCell sx={{  }}>Yoshi</TableCell>
//           </TableRow>
//         </TableHead>

//         <TableBody>
//           {rows.length > 0 ? (
//             rows.map((row: any) => (
//               <TableRow key={row._id || row.id}>
//                 <TableCell sx={{ }}>{row.first_name}</TableCell>
//                 <TableCell sx={{ }}>{row.last_name}</TableCell>
//                 <TableCell sx={{ }}>{row.email}</TableCell>
//                 <TableCell sx={{ }}>{row.role}</TableCell>
//               </TableRow>
//             ))
//           ) : (
//             <TableRow>
//               <TableCell colSpan={4} sx={{ color: "#888", textAlign: "center" }}>
//                 Ma’lumot topilmadi oka 
//               </TableCell>
//             </TableRow>
//           )}
//         </TableBody>
//       </Table>
//     </TableContainer>
//   );
// };

// export default UserTable;


import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";

interface UserTableProps {
  rows: any[];
}

const roleColors: Record<string, "primary" | "success" | "warning" | "error"> = {
  admin: "error",
  manager: "primary",
  student: "success",
  teacher: "warning",
};

const UserTable: React.FC<UserTableProps> = ({ rows }) => {
  if (!Array.isArray(rows)) {
    console.error("rows massiv emas:", rows);
    return (
      <div className="text-red-500 font-bold p-4">
        Xatoli: ma’lumot formati noto‘g‘ri
      </div>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      <Table sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f3f4f6" }}>
            <TableCell sx={{ fontWeight: 700 }}>Ism</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Familiya</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Rol</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Yoshi</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.length > 0 ? (
            rows.map((row: any) => (
              <TableRow
                key={row._id || row.id}
                sx={{
                  "&:hover": {
                    backgroundColor: "#f9fafb",
                  },
                }}
              >
                <TableCell>{row.first_name || "-"}</TableCell>
                <TableCell>{row.last_name || "-"}</TableCell>
                <TableCell>{row.email || "-"}</TableCell>
                <TableCell>
                  <Chip
                    label={row.role || "Noma’lum"}
                    color={roleColors[row.role?.toLowerCase()] || "primary"}
                    size="small"
                  />
                </TableCell>
                <TableCell>{row.age || "-"}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={5}
                sx={{ color: "#888", textAlign: "center", py: 4 }}
              >
                Ma’lumot topilmadi 😢
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UserTable;
