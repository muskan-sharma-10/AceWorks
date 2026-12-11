import Header from "@/components/header";
import Footer from "@/components/footer";
import NotFoundContent from "@/app/(page)/not-found";

export default function GlobalNotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <NotFoundContent />
      </main>
      <Footer />
    </>
  );
}
