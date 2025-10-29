export const BurgerFeature = () => {

  return (
    <>
      <div className="burger-feature-block ptb-100 bg-image"
        style={{backgroundImage: "url('assets/images/bg/bg-pattent6.jpg')", marginBottom: "100px"}}>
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
                  <p>Freshly baked golden buns with a crispy crust and soft interior, adding the perfect texture and warmth to every bite.</p>
                </div>
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">100% Buffalo Beef</h3>
                  <p>Premium buffalo beef patty, seasoned to perfection and grilled to keep it juicy and flavorful.</p>
                </div>
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">French Cheddar</h3>
                  <p>Rich and creamy French cheddar melts beautifully, giving your burger a smooth, savory finish.</p>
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
                  <p>Juicy, ripe tomato slices bring a refreshing tang that balances the rich flavors of the burger.</p>
                </div>
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">Wet Onions</h3>
                  <p>Crisp onion rings with a mild, sweet-spicy taste — adding aroma and a satisfying crunch.</p>
                </div>
                <div className="single-burger-feature">
                  <div className="div-circle"></div>
                  <h3 className="heading24">Fresh lettuce</h3>
                  <p>Crisp, green lettuce leaves that keep every bite light, fresh, and full of life.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}