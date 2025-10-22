export const Error404Page = () => {
  return (
    <>
      <div className="error-page-block section-block ptb-100 bg-image bg-overlay"
        style={{ backgroundImage: "url('https://thuc-pham-nha-hang.daca.vn/deliciousa/assets/images/bg/error-bg.jpg')" }}>

        <div className="copyright-text text-center">
          <p>© 2025 <span>Deliciousa Restaurants</span> All Rights Reserved</p>
        </div>
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-5">
              <div className="error-page-content text-center text-white">
                <h2 className="title-heading">Error</h2>
                <h1 className="error-heading">4<span>0</span>4</h1>
                <h3 className="error-title">This page not been found</h3>
                <p>We are really sorry, but the page you requested is missing. Perhaps searching again can
                  help. Or back to <a href="/">Home Page</a></p>
                <div className="search-form-area">
                  <form className="search-form" action="#" method="get">
                    <div className="input-group">
                      <input type="search" name="s" className="form-controllar"
                        placeholder="Search Or Enter your Keyword" />
                      <span className="input-group-btn">
                        <button className="btn btn-default btn-white" type="submit"><span
                          className="fa fa-search"></span></button>
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}