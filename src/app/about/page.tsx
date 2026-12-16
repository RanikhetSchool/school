import About from "@/components/about/about";
import OurDesc from "@/components/about/our-desc";
import Banner from "@/components/banner";
import Branches from "@/components/branches";
import AccountDetails from "@/components/academics/account-details";


export default function Home() {
  return (
    <main className="">
      <Banner
        source="/assets/image/about-banner.jpg"
        title="About School"
        description="Beershiva - Ranikhet"
      />
      <About />
      <OurDesc />
      <AccountDetails />
      <Branches />

    </main>
  );
}
