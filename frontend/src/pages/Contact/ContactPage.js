export const ContactPage = () => {
  return (
    <>
      <div id="contact-block" class="contact-block">
        <div id="contact_map">
          <iframe
            title="Google Map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.885628681678!2d105.78058637500094!3d21.037530087555038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab3837c5dc17%3A0xd47ab3b7d0b8d4ad!2sFPT%20University!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
          ></iframe>
        </div>
        <div class="contact-form-area-outer">
          <div class="contact-form-area">
            <div class="contact-form-area-inner">
              <h2 class="contact-heading">get in touch</h2>
              <form class="contact-form" id="contect-forms">
                <div class="row">
                  <div class="col-12">
                    <div class="form-group">
                      <input name="name" type="text" placeholder="Full Name" />
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-group">
                      <input name="email" type="email" placeholder="Email Address" />
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-group">
                      <input name="subject" type="text" placeholder="Subject" />
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-group">
                      <textarea name="comment" placeholder="Message"></textarea>
                    </div>
                  </div>

                  <div class="col-12 text-center">
                    <div class="loading"></div>
                    <button
                      type="submit"
                      id="submit"
                      class="btn btn-default btn-primary btn-white btn-contact"
                      onClick={(e) => {
                        alert("Cảm ơn bạn! Chúng tôi đã nhận được tin nhắn của bạn.");
                        e.target.reset();
                      }}
                    >Send Now</button>
                  </div>
                </div>
              </form>

              <div class="done mrt-15">
                <strong>Thank you!</strong> We have received your message.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}