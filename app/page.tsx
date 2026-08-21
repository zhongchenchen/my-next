import Image from "next/image";

export default function Home() {
  const baseUrl = process.env.ENV;
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      zhcc{baseUrl}
    </div>
  );
}
