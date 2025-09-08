import React from 'react'
import styles from './display.module.css'
import { Container } from 'react-bootstrap'
import DisplayJobsComponent from '../displayJobs/DisplayJobsComponent'
function DisplayComponent({ filters }) {
    const { department, location, function: func } = filters
    const dropdownNew = department || location || func

    if (!dropdownNew) return null
    return (
        <Container>
            <div className={styles.display}>
                {department && (
                    <div className={styles.display_each}>
                        <p>{department}</p>
                        <span className={styles.delete}>
                            <a><i className="fa-solid fa-x"></i></a>
                        </span>
                    </div>
                )}
                {location && (
                    <div className={styles.display_each}>
                        <p>{location}</p>
                        <span className={styles.delete}>
                            <a><i className="fa-solid fa-x"></i></a>
                        </span>
                    </div>
                )}
                {func && (
                    <div className={styles.display_each}>
                        <p>{func}</p>
                        <span className={styles.delete}>
                            <a><i className="fa-solid fa-x"></i></a>
                        </span>
                    </div>
                )}
            </div>
        </Container>
    )
}

export default DisplayComponent