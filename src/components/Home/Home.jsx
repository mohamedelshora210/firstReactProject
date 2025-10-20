import React from 'react'
import style from './Home.module.css'
import image from '../../assets/imgi_1_avataaars.svg'
export default function Home() {
  return (
    <>
      <section className={`vh-100  ${style.background}`}>
        <div className="container h-100">
          <div className="inner d-flex flex-column align-items-center justify-content-center h-100">
            <img src={image} className={style.image} alt="avatar" />
            <div className="content text-white text-center">
              <h2 className='my-4 text-uppercase fw-bold h1'>start Framework</h2>

              <div className='d-flex align-items-center justify-content-center mb-3'>
                <div className={style.icon}></div>
                <i className='fas fa-star'></i>
                <div className={style.icon}></div>
              </div>
              <span>Graphic Artist - Web Designer - Illustrator</span>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
