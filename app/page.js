import Navbar from "@/components/global/Navbar";
import Hero from "@/components/home-page/Hero";
import Philosophy from "@/components/home-page/Philosophy";
import Projects from "@/components/home-page/Projects";
import Company from "@/components/home-page/Company";
import Footer from "@/components/global/Footer";
import MainBackground from "@/components/global/MainBackground";
import CustomLoader from "@/components/global/CustomLoader";
import LiquidLensDistortion from "@/components/global/LiquidLensDistortion";
import Faq from "@/components/global/Faq";
import JsonLd from "@/components/global/JsonLd";
import { siteContent } from "@/lib/content";
import { getHomeFaqs } from "@/lib/faq";
import { SITE_URL, BUSINESS, graph, webPageSchema, faqSchema } from "@/lib/seo";

const homeSchema = graph(
  webPageSchema({
    url: SITE_URL,
    name: "TMMWORLD | Brand Building & Web Development Agency in Jamnagar",
    description: BUSINESS.description,
  }),
  faqSchema(getHomeFaqs(siteContent), SITE_URL)
);

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <CustomLoader />
      <LiquidLensDistortion lensRadius={200} maxDistort={48} speedFactor={18}>
        <MainBackground />
        <div className="relative z-10">
          <Navbar />
          <main className="w-full bg-transparent">
            <Hero />
            <div className="h-60 md:h-[40vh]" />
            <Philosophy />
            <div className="h-60 md:h-[40vh]" />
            <Projects />
            <div className="h-28 md:h-[25vh]" />
            <Company />
            <Faq />
          </main>
          <Footer />
        </div>
      </LiquidLensDistortion>
    </>
  );
}
