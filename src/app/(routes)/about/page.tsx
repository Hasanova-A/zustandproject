import React from 'react'

const About = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="about-sec mt-5">
            <div className="col-12 col-md-4">
              <div className="about-text">
                <h1>Designed for Living. Built for Comfort.</h1>
                <p>At our store, we believe your home should reflect both your style and your lifestyle. Whether you're creating a cozy corner to unwind, furnishing a space for gathering and connection, or elevating your interior with timeless pieces, we’re here to help you bring it all together. Discover furniture that blends comfort, function, and design - so you can live beautifully every day.</p>
              </div>
            </div>
            <div className="col-12 col-md-7 ms-5">
              <div className="about-img ms-5">
                <img src="/images/about.webp" alt="" />
              </div>
            </div>
          </div>
        </div>

      </div>

    </>
  )
}

export default About