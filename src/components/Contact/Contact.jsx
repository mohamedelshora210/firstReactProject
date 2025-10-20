import React, { useState } from 'react'
import style from './Contact.module.css'
import Button from './../../../node_modules/bootstrap/js/src/button';
export default function Contact() {
  const [translateName, setTranslateName] = useState(style.hide);
  const [translateAge, setTranslateAge] = useState(style.hide);
  const [translateEmail, setTranslateEmail] = useState(style.hide);
  const [translatePassword, setTranslatePassword] = useState(style.hide);
 
  function get(moveLabel , setTranslate){
   let x = !moveLabel.value? style.hide :style.show;
    setTranslate(x)

  }
 
  return (
    <>
         <section className='py-5 mt-5'>
             <div className="container">
                 <div className={` d-flex align-items-center justify-content-center flex-column mb-5 ${style.color}`}>
                   <h2 className='my-4 text-uppercase fw-bold h1 '>conatct section</h2>
                   <div className='d-flex align-items-center justify-content-center mb-3'>
                       <div className={style.icon}></div>
                       <i className='fas fa-star'></i>
                       <div className={style.icon}></div>
                     </div>
                 </div>
                 <form action="" className={`mx-auto ${style.width}`}>
                  
                    <div className="mb-3  ">
                      <label htmlFor="userName" className={`form-label ${translateName} `}>userName :</label>
                      <input type="text" onInput={(e)=>get(e.target , setTranslateName)} className={`form-control ${style.input}`} id="userName" placeholder="userName" name='userName' />
                    </div>

                    <div className="mb-3  ">
                      <label htmlFor="userAge" className={`form-label ${translateAge} `}>userAge :</label>
                      <input type="text" onInput={(e)=>get(e.target , setTranslateAge)} className={`form-control ${style.input}`} id="userAge" placeholder="userAge" name='userAge' />
                    </div>

                    <div className="mb-3  ">
                      <label htmlFor="userEmail" className={`form-label ${translateEmail} `}>userEmail :</label>
                      <input type="email" onInput={(e)=>get(e.target , setTranslateEmail)} className={`form-control ${style.input}`} id="userEmail" placeholder="userEmail" name='userEmail' />
                    </div>

                    <div className="mb-4">
                      <label htmlFor="userPassword" className={`form-label ${translatePassword} `}>userPassword :</label>
                      <input type="password" onInput={(e)=>get(e.target , setTranslatePassword)} className={`form-control ${style.input}`} id="userPassword" placeholder="userPassword" name='userPassword' />
                    </div>
                      <button className={`btn ${style.button}`}>Send Message</button>
                 </form>
             </div>
           </section> 
    </>
  )
}
