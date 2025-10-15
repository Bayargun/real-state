import Hero from "./components/hero/page";
import Services from "./components/services/page";

export default function Home() {
  return (
    <div className="w-screen h-screen">
      <Hero />
      <Services />
    </div>
  );
}
