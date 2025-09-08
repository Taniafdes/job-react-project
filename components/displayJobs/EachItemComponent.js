import React from 'react'
import styles from './eachItem.module.css'
function EachItemComponent({ department, address, fulltime }) {
  return (
    <div className={styles.each_cl}>
      <div className={styles.eachDesc}>
        <i className="fa fa-toolbox"></i>
        <p>{department}</p>
      </div>

      <div className={styles.eachDesc}>
        <i className="fa-solid fa-location-pin"></i>
        <p>{address}</p>
      </div>
      <div className={styles.fullTime}>
        <p>{fulltime}</p>
      </div>
    </div>
  )
}

export default EachItemComponent