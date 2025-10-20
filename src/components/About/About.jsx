import React from 'react'
import style from './About.module.css'
export default function About() {
  return (
    <>
      <section className={`vh-100  ${style.background}`}>
        <div className='d-flex align-items-center justify-content-center flex-column h-100'>
          <div className=" text-white d-flex align-items-center justify-content-center flex-column ">
                  <h2 className='my-4 text-uppercase fw-bold h1'>about component</h2>
                  <div className='d-flex align-items-center justify-content-center mb-3'>
                      <div className={style.icon}></div>
                      <i className='fas fa-star'></i>
                      <div className={style.icon}></div>
                    </div>
        </div>
        <div className="container text-white">
            <div className="row">
              <div className="col-md-6">
                <div className='mx-5 mb-4'>
                    <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>

                </div>
              </div>
              <div className="col-md-6">
                <div className='mx-5 mb-4'>
                    <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>

                </div>
              </div>
            </div>
        </div>
        </div>
      </section>
    </>
  )
}
