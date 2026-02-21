import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <div className="flex flex-col justify-center items-center h-[44vh] text-white gap-4">
      <div className="font-bold flex justify-center items-center gap-2 text-5xl">Buy me a chai <img width={88} src="/tea3.gif" alt="" /></div>
      <p>A crowdfunding platforms for creators. Get funded by your fans. Start now</p>

      <div className="flex gap-2 mt-5">
        <Link href="/login">
        <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2.5 text-center leading-5 cursor-pointer">Start Here</button>
        </Link>

        <Link href="/about">
        <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2.5 text-center leading-5 cursor-pointer">Read More</button>
        </Link>
      </div>
    </div>

    <div className="bg-white h-1 opacity-10">
    </div>

    <div className="text-white container mx-auto py-32">
      <h2 className="text-3xl text-center font-bold mb-14">Your fans can buy you a chai</h2>
      <div className="flex gap-5 justify-around">
        <div className="item space-y-3 flex flex-col items-center justify-center">
          <img className="bg-slate-400 rounded-full p-2" width={88} src="/man.gif" alt="" />
          <p className="font-bold">Fund yourself</p>
          <p>Your fans are available to help you</p>
        </div>

        <div className="item space-y-3 flex flex-col items-center justify-center">
          <img className="bg-slate-400 rounded-full p-2" width={88} src="/coin.gif" alt="" />
          <p className="font-bold">Fund yourself</p>
          <p>Your fans are available to help you</p>
          <p></p>
        </div>

        <div className="item space-y-3 flex flex-col items-center justify-center">
          <img className="bg-slate-400 rounded-full p-2" width={88} src="/group.gif" alt="" />
          <p className="font-bold">Fans' help</p>
          <p>Your fans are available to help you</p>
        </div>
      </div>
    </div>

    <div className="bg-white h-1 opacity-10">
    </div>

    <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
      <h2 className="text-3xl text-center font-bold mb-14">Learn More</h2>
      <iframe width="560" height="315" src="https://www.youtube.com/embed/PaF7QuGhLp0?si=CON49NMmDCF-E8m5" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
    </div>

    </>
  );
}
