import Header from "@/components/header";
import Footer from "@/components/footer";
import BorrowExplorer from "@/components/borrow-explorer";

export default function BorrowPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 px-6 py-24">
        <div className="max-w-6xl mx-auto justify-center flex items-center">
          <BorrowExplorer />
        </div>
      </main>
      <Footer />
    </div>
  );
}
