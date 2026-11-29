import Hero from "@/components/hero";
import Howit_work from "@/components/Howit_work";
import Services_cart from "@/components/services-cart";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Services_cart></Services_cart>
      <Howit_work></Howit_work>
    </main>
  );
}
