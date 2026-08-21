import React from "react";
 
function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div>我是auth的头{children}</div>
}

export default AuthLayout