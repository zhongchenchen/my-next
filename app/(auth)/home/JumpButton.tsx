'use client'

import { useRouter, useSearchParams, usePathname } from "next/navigation";


function JumpButton() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();

  console.log('zhcc####',pathName);

  const type = searchParams.get('type')
  const jump = () => {
    router.push('/admin')
  }
  return <button onClick={jump}>我是home的内容{type}</button>
}

export default JumpButton
