'use client'

import { use } from "react";

function HomeDetail({ params }: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params);
  return (
    <div>
      <p>home 的动态参数 slug = {slug}</p>
    </div>
  )
}

export default HomeDetail
