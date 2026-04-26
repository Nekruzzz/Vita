"use client";
import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Doctors from "@/components/Doctors";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import AppointmentModal from "@/components/AppointmentModal";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <SmoothScroll />
      <Header onBookClick={() => setShowModal(true)} />
      <main>
        <Hero onBookClick={() => setShowModal(true)} />
        <Services />
        <Stats />
        <Doctors />
        <Testimonials />
      </main>
      <Footer />
      <AnimatePresence>
        {showModal && (
          <AppointmentModal onClose={() => setShowModal(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
