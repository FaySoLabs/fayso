import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { CompanyCta } from "../components/CompanyCta";
import { Hero } from "../components/Hero";
import { ProductMarquee } from "../components/ProductMarquee";
import { ProductShowcase } from "../components/ProductShowcase";
import { Services } from "../components/Services";

export default component$(() => {
  return (
    <>
      <Hero />
      <ProductMarquee />
      <Services />
      <ProductShowcase />
      <CompanyCta />
    </>
  );
});

export const head: DocumentHead = {
  title: "FaySo Labs — A Place Where Ideas Become Creations",
  meta: [
    {
      name: "description",
      content:
        "FaySo Labs is a software company building focused business platforms, AI learning tools, and cross-framework developer ecosystems.",
    },
  ],
};
