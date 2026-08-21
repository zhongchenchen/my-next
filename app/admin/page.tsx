import React from "react";
 
async function Admin({params}:{
  params: Promise<{auth: string}>
}) {
  const { auth } = await params;
  console.log('zhcc####',auth)
  return <div>我是admin的内容</div>
}

export default Admin