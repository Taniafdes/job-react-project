import React from 'react'
import styles from './header.module.css'
function HeaderComponent({ head }) {
    return (
        <div className={styles.head_left}>
            <h3>{head}</h3>
        </div>
    )
}

export default HeaderComponent