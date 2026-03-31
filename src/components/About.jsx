import React from "react";

const About = () => {
  return (
    <section id="about" className="py-12 md:py-20">
      <div className="container">
        {/* <!-- wrapper --> */}
        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
          <img
            className="rounded-xl shadow-md object-cover"
            src="/src/assets/about-home.webp"
            alt="2 people working together"
          />
          {/* <!-- details --> */}
          <div>
            <h2 className="title">About Our Company</h2>
            <p className="mb-6">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team of 50+ professionals delivers measurable
              results.
            </p>
            <ul>
              {/* <!-- 1 --> */}
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563eb"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-check-icon lucide-check"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <p>10+ years combined industry experience</p>
              </li>
              {/* <!-- 2 --> */}
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563eb"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-check-icon lucide-check"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <p>50+ successful projects delivered</p>
              </li>
              {/* <!-- 3 --> */}
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563eb"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-check-icon lucide-check"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <p>Client-focused approach with 24/7 support</p>
              </li>
            </ul>
            <a href="#" className="btn btn--blue">
              Learn more About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
