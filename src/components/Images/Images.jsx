import React from 'react'
import style from './Images.module.css'
export default function Images({image , getChange , imageChange}) {
  return (
    <>
      <div className="col-lg-4">
        <div className={`inner rounded-3 overflow-hidden text-center position-relative ${style.inner}`}>
            <img src={image.image} className='w-100 ' alt="picture" />
            <div onClick={(e)=>getChange(e)} className={`position-absolute top-0 bottom-0 start-0 end-0  d-flex align-items-center justify-content-center rounded-3 ${style.layer}`} data-bs-toggle="modal" data-bs-target="#exampleModal">
                <i className='fas fa-plus fa-5x fw-bolder text-white'></i>
             </div>
        </div>
      </div>

        {imageChange && <div className="modal fade modal-lg" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                 <div className="modal-body p-1">
                    <img src={imageChange} className='w-100' alt="" />
                 </div>
                </div>
            </div>
        </div>}
    </>
  )
}
