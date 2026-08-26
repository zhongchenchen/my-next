import Link from "next/link";
import JumpButton from "./JumpButton";

async function Home({ searchParams }: {
  searchParams: Promise<{ type: string }>
}) {
  const { type } = await searchParams;
  return (
    <div>
      <JumpButton />
      <div>searchParams: { type }</div>
      <nav>
        <Link href="/admin">跳转 Admin</Link>
      </nav>
    </div>
  )
}

export default Home
