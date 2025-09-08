import React from 'react'
import styles from './detailRight.module.css'
import Header2Component from '../header/Header2Component'
import { Empty, Spin } from 'antd';
function DetailRightComponent({ jobIdTitle, jobId, department }) {
  //console.log('jobId', jobId, jobIdTitle, department)
  const [jobs, setJobs] = React.useState([]);

  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => {
    async function loadJobs() {
      try {
        setLoading(true);
        const res = await fetch("/api/jobs");
        const jobs = await res.json();
        const grouped = jobs.reduce((x, y) => {
          const eachDepartment = y?.department?.title;
          if (!x[eachDepartment]) x[eachDepartment] = [];
          x[eachDepartment].push(y);
          return x;
        }, {});
        //console.log('group', grouped)
        setJobs(grouped);
      } catch (err) {
        console.error("Failed to fetch jobs", err);
      }
      finally {
        setLoading(false);
      }
    }
    loadJobs();
  }, []);

  const deptJobs = jobs[department] || [];
  const otherJobs = deptJobs.filter((job) => job.id !== jobId);



  return (
    <div className={styles.displayJobs}>
      <Header2Component head={'other jobs'} />
      {otherJobs.length > 0 ? (
        <div className={styles.right_layout}>
          {loading ? (
            <div className={styles.spinner}>
              <Spin />
            </div>
          ) : otherJobs.map((x) => (
            <div className={styles.each_fl}>
              <h6>{x.title}</h6>
              <div className={styles.each_cl}>
                <div className={styles.eachDesc}>
                  <i className="fa fa-toolbox"></i>
                  <p>{x.department.title}</p>
                </div>

                <div className={styles.eachDesc}>
                  <i className="fa-solid fa-location-pin"></i>
                  <p>{x.location.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : <><Empty/></>}

    </div>
  )
}

export default DetailRightComponent