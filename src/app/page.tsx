"use client";

import Slider from "@/components/Bg";
import AboutUs from "@/components/pages/About/AboutUs";
import MainFeatures from "@/components/pages/mainFeatures/Mainfeatures";
import MainServices from "@/components/pages/MainServices/MainService";
import SideListings from "@/components/pages/SideListings/SideListings";
import ContactPage from "@/components/pages/Contact/Contact";
import useTranslateBackend from "@/hooks/useTranslateBackend";


export default function Home() {
  const { t } = useTranslateBackend();

  return (
    <div>
      {/* <h1>{t("Welcome to PALANCA Brokers")}</h1> */}
      <Slider />
      <AboutUs />
      <MainFeatures />
      <SideListings />
      <MainServices />
      <ContactPage />
    </div>
  );
}
