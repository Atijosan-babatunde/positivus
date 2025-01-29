import Banner from "../../contents/banner/Banner";
import Navbar from "../../contents/navbar/Navbar";
import Services from "../../contents/services/Services";

const LandingPage = () => {
  return (
    <>
      <div>
        <Navbar />
        <Banner />
        <Services />
      </div>
    </>
  );
};

export default LandingPage;
