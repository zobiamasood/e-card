import React from 'react'

const BackCard = ({instruction,note,validity,signature,lostNote,uni,address,website,contact}) => {
  return (
    <div className='back-card'>
        <p className='instruction'>{instruction}</p>
        <p className='note'>{note}</p>
        <p className='validity'>{validity}</p>
        <div className="signature-box">
            <img src={signature} alt="signature" className='sig-img'/>
            <p>Registrar</p>
            </div>
        <p className='lostNote'>{lostNote}</p>
        <div className='information'>
            <h2 className='uni'>{uni}</h2>
            <p className='address'>{address}</p>
            <p className='website'>{website}</p>
            <p className='contact'>{contact}</p>
            
        </div>

      
    </div>
  )
}

export default BackCard
