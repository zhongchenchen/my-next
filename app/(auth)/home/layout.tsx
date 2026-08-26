import React from "react";
 
function HomeLayout({
  children,
  item1
}: Readonly<{
  children: React.ReactNode,
  item1: React.ReactNode
}>) {
  return <div>我是home的layout{children}{item1}</div>
}

export default HomeLayout