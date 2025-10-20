export const BurgerFeature = () => {

  return (
    <>
      <div className="burger-feature-block ptb-100 bg-image"
        style={{backgroundImage: "url('assets/images/bg/bg-pattent6.jpg')"}}>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="burger-food-logo text-center">
                <img src="assets/images/others/burger-logo.png" alt="Logo" />
              </div>
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-3">
              <div className="burger-feature-list feature-left">
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">Hot bread</h3>
                  <p>You think water moves fast, You should see ice. It moves like it has a mind. Like it
                    knows it.</p>
                </div>
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">100% Buffalo Beef</h3>
                  <p>You think water moves fast, You should see ice. It moves like it has a mind. Like it
                    knows it.</p>
                </div>
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">French Cheddar</h3>
                  <p>You think water moves fast, You should see ice. It moves like it has a mind. Like it
                    knows it.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="burger-feature-thumb">
                <img src="assets/images/others/flying-burger.png" alt="Logo" />
              </div>
            </div>
            <div className="col-lg-3">
              <div className="burger-feature-list feature-right">
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">Delicious Tomatoes</h3>
                  <p>You think water moves fast, You should see ice. It moves like it has a mind. Like it
                    knows it.</p>
                </div>
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">Wet Onions</h3>
                  <p>You think water moves fast, You should see ice. It moves like it has a mind. Like it
                    knows it.</p>
                </div>
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">Fresh lettuce</h3>
                  <p>You think water moves fast, You should see ice. It moves like it has a mind. Like it
                    knows it.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}