import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DestinationPage from "@/components/dest/DestinationPage";
import "./dest.css";

export const revalidate = 3600; // 현장 보고 날짜("어제" 등)와 이번 달이 따라가도록

export default function Home() {
  return (
    <>
      <Header />
      <DestinationPage title="군산" subtitle="원도심 근대 거리부터 고군산군도까지, 직접 다녀온 군산 여행 안내" />
      <Footer />
    </>
  );
}
