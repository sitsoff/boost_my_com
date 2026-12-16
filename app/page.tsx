import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Principle } from "@/components/sections/Principle";
import { Architecture } from "@/components/sections/Architecture";
import { Method } from "@/components/sections/Method";
import { Results } from "@/components/sections/Results";
import { Expertise } from "@/components/sections/Expertise";
import { SystemComponents } from "@/components/sections/SystemComponents";
import { SystemOutput } from "@/components/sections/SystemOutput";
import { Conclusion } from "@/components/sections/Conclusion";

export default function Home() {
  return (
    <div className="bg-black text-white antialiased">
      <Header />
      <main>
        <Hero />
        <Principle />
        <Architecture />
        <Method />
        <Results />
        <Expertise />
        <SystemComponents />
        <SystemOutput />
        <Conclusion />
      </main>
    </div>
  );
}
