import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Navbar from "./components/Navbar";
import * as Sentry from "@sentry/react";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";
import { lazy, Suspense } from "react";
import ModelSkeleton from "./components/ModelSkeleton";
const Model = lazy(() => import("./components/Model"));

function App() {
  return (
    <>
      <main className="bg-black">
        <Navbar />
        <Hero />
        <Highlights />
        <Suspense fallback={<ModelSkeleton />}>
          <Model />
        </Suspense>
        <Features />
        <HowItWorks />
        <Footer />
      </main>
    </>
  );
}

export default Sentry.withProfiler(App);
