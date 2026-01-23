import SportImage from "../../assets/imeges/banner.png"; 
import Button from "../Attoms/Button";


const HeroSection = () => {
  return (
    <div
      className="position-relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0275f8 0%, #08d801 100%)",
        minHeight: "550px",
      }}
    >
      <div className="container">
        <div className="row align-items-center" style={{ minHeight: "400px" }}>

          
          <div className="col-lg-6 text-white py-5">
            <h1 className="display-3 fw-bold mb-4">Sport Shop Champians</h1>
            <p className="lead mb-4">
              Elevate your game with premium spots
            </p>

            <div className="d-flex gap-3">
              <Button text="Shop Now" className="btn-outline-light btn-lg px-5" />
              <Button text="View" className="btn-outline-light btn-lg px-5" />
            </div>
          </div>

          
          <div className="col-lg-6 d-none d-lg-block text-center">
            <img
              src={SportImage}  
              alt="Banner"
              className="img-fluid"
              style={{ maxWidth: "100%" }}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroSection;
