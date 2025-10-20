import React from 'react'
import style from './Footer.module.css'
export default function Footer() {
  return (
    <>
      <section className={`py-5 ${style.background}`}>
        <div className="container py-5">
            <div className="row gy-5">
                <div className="col-lg-4">
                    <div className="inner text-center">
                        <h2 className='mb-2'>LOCATION</h2>
                        <p className='mb-2'>2215 John Daniel Drive</p>
                        <p className='mb-2'>Clark, MO 65243</p>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="inner text-center">
                        <h2 className='mb-3'>AROUND THE WEB</h2>
                        <div className="icon">
                            <span className={`${style.icon}`}><i className='fab fa-facebook'></i></span>
                            <span className={`${style.icon}`}><i className='fab fa-twitter'></i></span>
                            <span className={`${style.icon}`}><i className='fab fa-linkedin-in'></i></span>
                            <span className={`${style.icon}`}><i className='fas fa-globe'></i></span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="inner text-center">
                        <h2 className='mb-2'>ABOUT FREELANCER</h2>
                        <p className=''>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                        
                    </div>
                </div>
            </div>
        </div>
      </section>
      <section className={`py-4 text-center ${style.backgroundFooter}`}>
        <p>Copyright © Your Website 2021</p>
      </section>
    </>
  )
}
