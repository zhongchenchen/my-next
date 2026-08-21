'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, use } from "react";

function Home({ params }: {
  params: Promise<{ z: string }>
}) {
  const router = useRouter();
  console.log('[home] module render (client)');
  const { z } = use(params);
  console.log('zhcc####',z)
  

  useEffect(() => {
    console.log('[home] mounted -> hydration OK');
  }, []);

  const jump = () => {
    console.log('[home] button clicked');
    router.push('/admin')
  }
  return (
    <div>
      <button onClick={jump}>我是home的内容</button>
      <nav>
        <Link href="/admin">跳转 Admin</Link>
      </nav>
    </div>
  )
}

export default Home
