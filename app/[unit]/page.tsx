import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import UnitPage from "@/components/UnitPage";
import Contact from "@/components/sections/Contact";
import { getUnit, groupCompanyLine, units } from "@/lib/data";

type Props = { params: { unit: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return units.map((unit) => ({ unit: unit.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const unit = getUnit(params.unit);
  if (!unit) return {};
  return {
    title: unit.name,
    description: `${unit.sells}. ${unit.description} ${groupCompanyLine}.`,
    alternates: { canonical: unit.path },
    openGraph: {
      title: `${unit.name} | ${groupCompanyLine}`,
      description: unit.description,
      url: unit.path
    }
  };
}

export default function Page({ params }: Props) {
  const unit = getUnit(params.unit);
  if (!unit) notFound();

  return (
    <>
      <Navbar unit={unit} />
      <main>
        <UnitPage unit={unit} />
        <Contact defaultUnit={unit.slug} />
      </main>
      <Footer unit={unit} />
    </>
  );
}
