'use client'

import { useParams } from "next/navigation"

function HomeDetail({ params }: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = useParams<{slug: string}>()
  return (
    <div>
      <p>home 的动态参数 slug = {slug}</p>
    </div>
  )
}

export default HomeDetail
