import React from 'react'
import styles from './social.module.css'
import Header2Component from '../header/Header2Component'
import { useRouter } from 'next/router'
function SocialMediaComponent() {
    const router = useRouter();
    return (
        <section className={styles.social}>
            <Header2Component head={'Share Jobs Opening'} />
            <div className={styles.media}>
                <div className={styles.eachIcon}>
                    <a onClick={() => router.push('https://www.facebook.com/teknorix/')}><i className="fa-brands fa-square-facebook"></i></a>
                </div>
                <div className={styles.eachIcon}>
                    <a onClick={() => router.push('https://www.linkedin.com/company/onstro/posts/?feedView=all')}><i className="fa-brands fa-linkedin"></i></a>
                </div>
                <div className={styles.eachIcon}>
                    <a><i className="fa-brands fa-twitter"></i></a>
                </div>
            </div>
        </section>
    )
}

export default SocialMediaComponent