import React from 'react'
import style from './Notfound.module.css'

export default function Notfound() {
  return (
    <>

    <section className={`${style.page_404} vh-100 pt-5 mt-5`}>
      <div className="container">
        <div className="row">	
          <div className="col-sm-12 ">
            <div className="col-sm-12   text-center mx-auto">
              <div className={style.four_zero_four_bg}>
                <h1 className="text-center fw-bold">404</h1>
              </div>
              <div className={style.contant_box_404}>
                <h3 className="h2 fw-bold">
                  Look like you're lost
                </h3>
                <p className='fw-bold'>the page you are looking for not avaible!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    </>
  )
}
