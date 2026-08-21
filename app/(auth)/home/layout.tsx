import React from "react";
 
function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div>我是home的头{children}</div>
}

export default HomeLayout