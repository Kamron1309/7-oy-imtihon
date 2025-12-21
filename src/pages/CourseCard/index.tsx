// import { Card, CardContent, Typography } from "@mui/material";

// export default function CourseCard({ course }: { course: any }) {
//   return (
//     <Card
//       sx={{
//         p: 2,
//         width: 260,
//         backgroundColor: "#121212",
//         color: "#fff",
//         borderRadius: 3,
//         boxShadow: "0 0 15px rgba(0,0,0,0.5)",
//         transition: "all 0.3s ease",
//         "&:hover": {
//           transform: "translateY(-5px)",
//           boxShadow: "0 0 25px rgba(255,255,255,0.2)",
//         },
//       }}
//     >
//       <CardContent>
//         <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
//           {course.name || "Noma’lum kurs"}
//         </Typography>
//         <Typography variant="body2" sx={{ opacity: 0.8 }}>
//           Yo‘nalish: {course.field || "-"}
//         </Typography>
//         <Typography variant="body2" sx={{ opacity: 0.8 }}>
//           Narxi: {course.price ? `${course.price} so‘m` : "Noma’lum"}
//         </Typography>
//         <Typography
//           variant="body2"
//           sx={{
//             mt: 1,
//             color: course.is_freeze ? "orange" : "lightgreen",
//             fontWeight: 600,
//           }}
//         >
//           {course.is_freeze ? "Muzlatilgan" : "Aktiv turibtiku"}
//         </Typography>
//       </CardContent>
//     </Card>
//   );
// }


import { Card, CardContent, Typography, Chip, Box } from "@mui/material";

export default function CourseCard({ course }: { course: any }) {
  const isFrozen = course.is_freeze;

  return (
    <Card
      sx={{
        p: 2.5,
        width: 270,
        borderRadius: 4,
        color: "#E5E7EB",
        background: isFrozen
          ? "linear-gradient(135deg, #1F2933, #111827)"
          : "linear-gradient(135deg, #0F172A, #1E293B)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
        transition: "all 0.35s ease",
        "&:hover": {
          transform: "translateY(-8px) scale(1.02)",
          boxShadow: "0 20px 45px rgba(0,0,0,0.8)",
        },
      }}
    >
      <CardContent sx={{ p: 0 }}>
        {/* STATUS */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
          <Chip
            label={isFrozen ? "Muzlatilgan" : "Aktiv"}
            size="small"
            sx={{
              fontWeight: 600,
              color: isFrozen ? "#FBBF24" : "#22C55E",
              backgroundColor: isFrozen
                ? "rgba(251,191,36,0.15)"
                : "rgba(34,197,94,0.15)",
              border: "1px solid",
              borderColor: isFrozen ? "#FBBF24" : "#22C55E",
            }}
          />
        </Box>

        {/* TITLE */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 1,
            color: "#F9FAFB",
            letterSpacing: 0.3,
          }}
        >
          {course.name || "Noma’lum kurs"}
        </Typography>

        {/* INFO */}
        <Typography variant="body2" sx={{ color: "#9CA3AF", mb: 0.5 }}>
          Yo‘nalish:{" "}
          <Box component="span" sx={{ color: "#E5E7EB", fontWeight: 500 }}>
            {course.field || "-"}
          </Box>
        </Typography>

        <Typography variant="body2" sx={{ color: "#9CA3AF" }}>
          Narxi:{" "}
          <Box component="span" sx={{ color: "#E5E7EB", fontWeight: 500 }}>
            {course.price ? `${course.price} so‘m` : "Noma’lum"}
          </Box>
        </Typography>
      </CardContent>
    </Card>
  );
}
