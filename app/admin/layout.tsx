import React from "react";
 
function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div>我是admin的头{children}</div>
}

export default AdminLayout