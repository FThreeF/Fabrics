import { Outlet } from "react-router-dom";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { cn } from "../../utils/cn";

export function MainLayout() {
  return (
    <>
      <Header />
      <main className={cn("flex-auto")}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
