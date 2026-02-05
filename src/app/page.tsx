// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }



"use client";

import Image from "next/image";
import Pic from '../../public/pic.jpg'
export default function AdvocateManojKumar() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 text-gray-900">

      {/* HERO */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

          {/* Dummy Photo */}
          <div className="w-48 h-48 relative rounded-full overflow-hidden border-4 border-white shadow-lg">
            <Image
              src={Pic}
              alt="Advocate Manoj Kumar"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Text */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold">
              Adv. Manoj Kumar
            </h1>
            <p className="mt-3 text-xl text-gray-300">
              Advocate, High Court
            </p>
            <p className="mt-4 text-gray-400 max-w-xl">
              Delivering justice through experience, integrity, and
              strong legal representation before the Hon’ble High Court.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-md p-10">
          <h2 className="text-3xl font-semibold border-b pb-3">
            About Advocate
          </h2>
          <p className="mt-6 text-gray-700 leading-relaxed">
            Adv. Manoj Kumar is a seasoned legal professional practicing
            before the Hon’ble High Court. He has successfully represented
            clients in complex civil, criminal, and constitutional matters.
            His approach combines in-depth legal knowledge with practical
            courtroom strategy.
          </p>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10 text-center">
            Practice Areas
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "Civil Litigation",
              "Criminal Matters",
              "High Court Writs",
              "Corporate Disputes",
              "Service Matters",
              "Legal Drafting & Advisory",
            ].map((area) => (
              <div
                key={area}
                className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition"
              >
                <p className="font-medium text-gray-800">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-md p-10">
          <h2 className="text-3xl font-semibold border-b pb-3">
            Experience
          </h2>
          <p className="mt-6 text-gray-700 leading-relaxed">
            With years of courtroom experience, Adv. Manoj Kumar has argued
            numerous matters before the High Court involving constitutional
            remedies, criminal appeals, civil disputes, and service law cases.
            Known for clarity of arguments and strong drafting skills.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-8">
            Contact Information
          </h2>

          <div className="space-y-3 text-gray-300">
            <p>📍 Chamber: High Court परिसर</p>
            <p>📧 Email: adv.manoj@example.com</p>
            <p>📞 Phone: +91-XXXXXXXXXX</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-400 text-center py-6 text-sm">
        © {new Date().getFullYear()} Adv. Manoj Kumar | Advocate, High Court
      </footer>

    </main>
  );
}
