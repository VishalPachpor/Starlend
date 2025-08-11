import Header from "@/components/header";
import Footer from "@/components/footer";
import EarnExplorer from "@/components/earn-explorer";

export default function EarnPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <EarnExplorer />
        </div>
      </main>
      <Footer />
    </div>
  );
}
