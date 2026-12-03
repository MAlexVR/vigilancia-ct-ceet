import { AreaList } from "@/components/area/AreaSelector";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header variant="home" />
      <main className="flex-1 flex flex-col items-center justify-center p-6 gap-5">
        <h2 className="text-2xl font-bold text-sena-blue text-center">Selecciona una vigilancia</h2>
        <div className="w-full max-w-sm rounded-xl border bg-card p-2 shadow-sm">
          <AreaList />
        </div>
      </main>
      <Footer />
    </div>
  );
}
