
import Sessions from "@/components/academics/sessions";
import TransferCertificate from "@/components/academics/transfer-certificate";
import Uniform from "@/components/academics/uniform";
import Banner from "@/components/banner";
import React from "react";
import ToppersResult from "../../components/home/toppers-result";

const page = () => {
  return (
    <>
      <Banner
        title="Academics"
        description="Beershiva - Ranikhet"
        source="/assets/image/academics-banner.jpg"
      />
    <ToppersResult />
      <Sessions />
      <Uniform />
      {/* <TransferCertificate /> */}
    </>
  );
};

export default page;
