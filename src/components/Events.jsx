import React, { useState } from "react";

const Events = () => {
  const [activeTab, setActiveTab] = useState("tabs-1");
  return (
    <section className="py-12 md:py-20">
      <div className="container">
        {/* <!-- wrapper --> */}
        <div className="max-w-200 mx-auto">
          <h2 className="title text-center">Events</h2>
          {/* <!-- links --> */}
          <div className="flex gap-5 justify-center bg-blue-500 p-5 text-white rounded-3xl mb-10">
            <h6
              className={`eventTab ${activeTab === "tabs-1" ? "active" : ""}`}
              onClick={() => setActiveTab("tabs-1")}
            >
              Upcoming
            </h6>
            <h6
              className={`eventTab ${activeTab === "tabs-2" ? "active" : ""}`}
              onClick={() => setActiveTab("tabs-2")}
            >
              Past
            </h6>
            <h6
              className={`eventTab ${activeTab === "tabs-3" ? "active" : ""}`}
              onClick={() => setActiveTab("tabs-3")}
            >
              Features
            </h6>
          </div>
          {/* <!-- content --> */}
          <div>
            {/* <!-- item1 --> */}
            <div
              className={`eventItem ${activeTab === "tabs-1" ? "active" : ""}`}
              id="tabs-1-detail"
            >
              <div className="eventItemWrap">
                {/* <!-- 1 --> */}
                <div className="eventCard">
                  <h5>Digital Transformation Webinar — March 15, 2026</h5>
                  <p>
                    Learn the latest strategies in digital transformation for
                    businesses of all sizes.
                  </p>
                </div>
                {/* <!-- 2 --> */}
                <div className="eventCard">
                  <h5>UI/UX Workshop - April 10, 2026</h5>
                  <p>
                    Hands-on session for creating user-friendly web interfaces.
                  </p>
                </div>
                {/* <!-- 3 --> */}
                <div className="eventCard">
                  <h5>SEO Strategy Bootcamp — May 5, 2026</h5>
                  <p>
                    Master the latest SEO techniques to boost online visibility.
                  </p>
                </div>
              </div>
            </div>
            {/* <!-- item2 --> */}
            <div
              className={`eventItem ${activeTab === "tabs-2" ? "active" : ""}`}
              id="tabs-2-detail"
            >
              <div className="eventItemWrap">
                {/* <!-- 1 --> */}
                <div className="eventCard">
                  <h5>StartupHub Launch Event – Jan 2026</h5>
                  <p>
                    Showcased our latest project success stories with live
                    demos.
                  </p>
                </div>
                {/* <!-- 2 --> */}
                <div className="eventCard">
                  <h5>TechCorp Annual Meetup – Feb 2026</h5>
                  <p>
                    Shared insights on web development and marketing strategies.
                  </p>
                </div>
                {/* <!-- 3 --> */}
                <div className="eventCard">
                  <h5>SEO Optimization Seminar – Dec 2025</h5>
                  <p>
                    Educational session on improving search engine performance.
                  </p>
                </div>
              </div>
            </div>
            {/* <!-- item3 --> */}
            <div
              className={`eventItem ${activeTab === "tabs-3" ? "active" : ""}`}
              id="tabs-3-detail"
            >
              <div className="eventItemWrap">
                {/* <!-- 1 --> */}
                <div className="eventCard">
                  <h5>AI-Powered Analytics Webinar – March 2026</h5>
                  <p>
                    Exclusive session on integrating AI into business analytics.
                  </p>
                </div>
                {/* <!-- 2 --> */}
                <div className="eventCard">
                  <h5>Client Success Spotlight – Jan 2026</h5>
                  <p>
                    Celebrating our clients’ digital achievements with
                    interactive demos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
