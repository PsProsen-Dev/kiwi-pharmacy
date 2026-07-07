import { Hero } from "@/components/sections/Hero";
import { QuickStats } from "@/components/sections/QuickStats";
import { Why } from "@/components/sections/Why";
import { ValuesGrid } from "@/components/sections/ValuesGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickStats />
      <Why />
      <ValuesGrid />
    </>
  );
}
