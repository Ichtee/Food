export const Footer = () => {
  return (
    <>
      <footer className="site-footer footer-style-twelve ptb-100">
        <div className="element-group">
          <div className="element one">
            <img src="/assets/images/element/element2.2.png" alt="Element" />
          </div>
          <div className="element two">
            <img src="/assets/images/element/element-footer6.png" alt="Element" />
          </div>
          <div className="element three">
            <img src="/assets/images/element/element-footer7.png" alt="Element" />
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="site-footer-content text-center">
                <div className="footer-logo">
                  <a href="index.html"><img src="/assets/images/logo/footer-logo17.png" alt="Logoo" /></a>
                </div>
                <div className="subscribe-form">
                  <form className="dv-form" id="mc-form"
                    action="https://miraclestudio.design/html/deliciousa-html/subscription.php"
                    method="post">
                    <div className="form-group">
                      <input id="mc-email" name="EMAIL" placeholder="Enter your email address here"
                        type="email" />
                    </div>
                    <button className="btn btn-default" name="Subscribe" id="subscribe-btn"
                      type="submit"><span className="fa fa-paper-plane"></span></button>
                  </form>
                </div>
                <ul className="footer-social">
                  <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                  <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fab fa-behance"></i></a></li>
                  <li><a href="#"><i className="fab fa-instagram"></i></a></li>
                  <li><a href="#"><i className="fab fa-tripadvisor"></i></a></li>
                </ul>
                <div className="copyright-text">
                  <p>© 2025 Deliciosa Burger Powered By <a href="#0">GR8-FER202</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}