import React from 'react'
import styles from './detail.module.css'
import { Col, Container, Row } from 'react-bootstrap'
import { Button, Spin } from 'antd'
import EachItemComponent from '../displayJobs/EachItemComponent'
import Header2Component from '../header/Header2Component'
import DetailRightComponent from './DetailRightComponent'
import SocialMediaComponent from '../social_media/SocialMediaComponent'
function DetailComponent({ id }) {
    //console.log('detailid', id)
    const [jobById, setJobById] = React.useState('')

    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        if (!id)
            return
        async function loadJobs() {
            try {
                setLoading(true)
                const res = await fetch(`/api/jobById?id=${id}`);
                const jobBy = await res.json();
                //console.log('jobBy', jobBy)
                setJobById(jobBy);
            } catch (err) {
                console.error("Failed to fetch jobs", err);
            }
            finally {
                setLoading(false)
            }
        }
        loadJobs();
    }, [id]);
    return (
        <section className={styles.detail}>
            <Container>
                {loading ? (
                    <div className={styles.spinner}>
                        <Spin />
                    </div>
                ) : jobById?.department &&
                <>
                    <h4> Details</h4>
                    <div className={styles.search_bar}>
                        <h4>{jobById?.department?.title} Department at Teknorix Systems Goa</h4>
                        <h1>{jobById?.title}</h1>
                        <EachItemComponent department={jobById?.industry}
                            address={jobById?.location?.title} fulltime={jobById?.type}
                        />
                        <Button className={styles.apply_button}>Apply</Button>
                        <hr></hr>
                        <Row>
                            <Col md={8} className={styles.right_padding}>
                                <div dangerouslySetInnerHTML={{ __html: jobById !== null ? jobById.description : <></> }} />
                            </Col>


                            <Col md={4}>
                                <DetailRightComponent jobIdTitle={jobById?.title} jobId={jobById.id} department={jobById?.department?.title} />
                                <SocialMediaComponent />
                            </Col>
                        </Row>
                    </div>
                </>

                }

            </Container>
        </section >
    )
}

export default DetailComponent