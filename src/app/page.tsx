import { HomeView } from "@/components/home/HomeView";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header variant="home" />
      <main className="flex-1">
        <HomeView />
      </main>
      <Footer />
    </div>
  );
}
