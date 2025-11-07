export const Banner = () => {

  return (
    <>
      <div className="frontpage-banner-section frontpage-banner-style-six bg-image"
        style={{backgroundImage: "url('assets/images/bg/hero-bg6.jpg')"}}>
        <div className="bg-shape-top bg-image" style={{backgroundImage: "url('assets/images/shape/shape-top6.png')"}}></div>
        <div className="container h-100">
          <div className="row align-items-end h-100">
            <div className="col-lg-12">
              <div className="frontpage-banner-content text-center">
                <div className="text-overlay">delicious</div>
                <div className="frontpage-banner-thumb">
                  <img src="assets/images/home/home-burger.png" alt="Burger Thumb" />
                </div>
                <div className="element-text left">
                  <h2 className="heading">large combo</h2>
                  <div className="price">add <span>14</span><sub>.99 £</sub></div>
                </div>
                <div className="element-text right">
                  <h2 className="heading">wild Burger</h2>
                  <div className="price">add <span>30</span><sub>.99 £</sub></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}