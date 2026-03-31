import React, { useEffect, useRef } from "react";

const Testimonials = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    // Initialize slider with delay to ensure DOM is ready
    const timer = setTimeout(() => {
      try {
        if (typeof window.tns !== "undefined") {
          window.tns({
            container: ".testimonialSlider",
            items: 1,
            slideBy: 1,
            speed: 100,
            autoplay: true,
            nav: true,
            navPosition: "bottom",
            autoplayButtonOutput: false,
            rewind: true,
            controlsContainer: "#controls",
            prevButton: ".prev",
            nextButton: ".next",
          });
        } else {
          console.warn("Tiny Slider library not loaded");
        }
      } catch (error) {
        console.warn("Error initializing slider:", error);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <h2 className="title text-center">Client Testimonials</h2>
        {/* <!-- wrapper --> */}
        <div className="max-w-3xl mx-auto">
          <div className="testimonialSlider" ref={sliderRef}>
            {/* <!-- 1 --> */}
            <div className="testimonialItem">
              <img src="/src/assets/testimonials-1.webp" alt="Sarah Johnson" />
              <p>
                "The team delivered our project ahead of schedule with
                exceptional quality. Our online sales increased by 120% within
                three months!"
              </p>
              <h6>Sarah Johnson</h6>
              <small>Marketing Director, TechCorp</small>
            </div>
            {/* <!-- 2 --> */}
            <div className="testimonialItem">
              <img src="/src/assets/testimonials-2.webp" alt="Michael Chen" />
              <p>
                "From design to deployment, their attention to detail was
                impressive. They became true partners in our digital
                transformation journey."
              </p>
              <h6>Michael Chen</h6>
              <small>CEO, StartupHub</small>
            </div>
            {/* <!-- 3 --> */}
            <div className="testimonialItem">
              <img src="/src/assets/testimonials-3.webp" alt="Emma Rodriguez" />
              <p>
                "Their SEO strategy tripled our organic traffic in 6 months.
                We've seen a dramatic improvement in lead quality and conversion
                rates."
              </p>
              <h6>Emma Rodriguez</h6>
              <small>CMO, GrowthSolutions</small>
            </div>
          </div>
          {/* <!-- controls --> */}
          <div id="controls" className="relative">
            <a className="prev">
              <div className="absolute bottom-40 -left-5 -translate-y-1/2 z-30">
                <button className="shadow-md size-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer flex items-center justify-center">
                  &lt;
                </button>
              </div>
            </a>
            <a className="next">
              <div className="absolute bottom-40 -right-5 -translate-y-1/2 z-30">
                <button className="shadow-md size-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer flex items-center justify-center">
                  &gt;
                </button>
              </div>
            </a>
          </div>
          <div className="tns-nav"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
