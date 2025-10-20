import React, { useState } from 'react'
import style from './Portfolio.module.css'
import img1 from '../../assets/imgi_1_poert1.png'
import img2 from '../../assets/imgi_2_port2.png'
import img3 from '../../assets/imgi_3_port3.png'
import Images from '../Images/Images'
export default function Portfolio() {

  const [imageChange, setImageChange] = useState(null)
  let images =[
    {image : img1},
    {image : img2},
    {image : img3},
    {image : img1},
    {image : img2},
    {image : img3},
  ];

  function getChange(e){
    let innerDiv = e.target.closest('.inner')
    let img = innerDiv.querySelector('img').src
   setImageChange(img)
   
  }

  return (
    <>
     <section className='py-5 mt-5'>
        <div className="container">
            <div className={` d-flex align-items-center justify-content-center flex-column ${style.color}`}>
              <h2 className='my-4 text-uppercase fw-bold h1 '>portfolio component </h2>
              <div className='d-flex align-items-center justify-content-center mb-3'>
                  <div className={style.icon}></div>
                  <i className='fas fa-star'></i>
                  <div className={style.icon}></div>
                </div>
            </div>
            <div className="row g-4">
                {images.map((image , index)=> <Images key={index} image={image} getChange={getChange} imageChange={imageChange}/>)}
            </div>
        </div>
      </section> 

    

    </>
  )
}
