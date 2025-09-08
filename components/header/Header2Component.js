import React from 'react'
import styles from './header2.module.css'
function Header2Component({ head }) {
    return (
        <div className={styles.head_left}>
            <h4>{head}</h4>
        </div>
    )
}

export default Header2Component