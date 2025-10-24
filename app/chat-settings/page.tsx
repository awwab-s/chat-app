// "use client";

// import SettingsPanel from "@/components/chat-settings/settings-panel";
// import ThemePreview from "@/components/chat-settings/theme-preview";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { MOCK_USERS } from "@/lib/mock-data";

// export default function ChatSettingsPage() {
//   const router = useRouter();
//   const [user, setUser] = useState<any>(null);
//   const [theme, setTheme] = useState("default");
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const userData = localStorage.getItem("user");
//     if (!userData) {
//       router.push("/");
//     } else {
//       setUser(JSON.parse(userData));
//       const savedTheme = localStorage.getItem("theme") || "default";
//       setTheme(savedTheme);
//       document.documentElement.setAttribute("data-theme", savedTheme);
//     }
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 640);
//     };  
//     checkMobile();
//     window.addEventListener("resize", checkMobile);
//     return () => window.removeEventListener("resize", checkMobile);
//   }, []);

//   const handleThemeChange = (newTheme: string) => {
//     setTheme(newTheme);
//     localStorage.setItem("theme", newTheme);
//     document.documentElement.setAttribute("data-theme", newTheme);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     router.push("/");
//   };

//   const handleClose = () => {
//     router.back();
//   };
  
//   if (isMobile) {
//     return (
//       <div className="flex h-screen bg-(--color-background) overflow-x-hidden">
//         <SettingsPanel
//           user={user}
//           theme={theme}
//           onThemeChange={handleThemeChange}
//           onClose={() => {/* Close settings logic for mobile */}}
//           onLogout={handleLogout}
//         />
//       </div>
//     );
//   }

//   return (
//     <div className="flex h-screen bg-(--color-background)">
//       <SettingsPanel
//         user={user}
//         theme={theme}
//         onThemeChange={handleThemeChange}
//         onClose={handleClose}
//         onLogout={handleLogout}
//       />
//       <ThemePreview theme={theme} />
//     </div>
//   );
// }