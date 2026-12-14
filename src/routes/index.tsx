import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { CompanyCta } from "../components/CompanyCta";
import { Hero } from "../components/Hero";
import { ProductShowcase } from "../components/ProductShowcase";
import { Services } from "../components/Services";

export default component$(() => {
  return (
    <>
      <Hero />
      <Services />
      <ProductShowcase />
      <CompanyCta />
    </>
  );
});

export const head: DocumentHead = {
  title: "FaySo Labs — Software Crafted with Quiet Precision",
  meta: [
    {
      name: "description",
      content:
        "FaySo Labs is a software company building focused business platforms, AI learning tools, and reliable cloud services.",
    },
  ],
};
