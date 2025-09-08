import React from 'react'
import styles from './displayJobs.module.css'
import { Container } from 'react-bootstrap'
import HeaderComponent from '../header/HeaderComponent'
import { Button, Spin } from 'antd'
import EachItemComponent from './EachItemComponent'
import { useRouter } from 'next/router'
function DisplayJobsComponent({ filters }) {

  const [jobs, setJobs] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();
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

  const searchTerm = filters?.search?.toLowerCase() || "";
  const { department, location, function: func } = filters;

  const filteredJobs = Object.entries(jobs).reduce((x, [dept, jobList]) => {
    const newJob = jobList.filter((job) => {
      const search = job?.title?.toLowerCase().includes(searchTerm);
      const dept = !department || job?.department?.title === department;
      const loc = !location || job?.location?.title === location;
      const func1 = !func || job?.function?.title === func;

      return search && dept && loc && func1;
    });

    if (newJob.length > 0) x[dept] = newJob;
    return x;
  }, {});


  const handClick = (id) => {
    router.push(
      {
        pathname: `/details/${id}`,
        query: { id: id },
      },
      undefined,
      { shallow: true }
    );
  }

  return (
    <Container>
      {loading ? (
        <div className={styles.spinner}>
          <Spin />
        </div>
      ) : Object.keys(filteredJobs).length > 0 ? (
        Object.entries(filteredJobs).map(([x, y]) => (
          <div className={styles.display} key={x}>
            <HeaderComponent head={x} />
            {y.map((p, q) => (
              <div className={styles.subItems} key={q}>
                <div className={styles.desc}>
                  <h4>{p?.title}</h4>
                  <EachItemComponent
                    department={p?.department?.title}
                    fulltime={p?.type}
                    address={p?.location?.title}
                  />
                </div>

                <div className={styles.sub_buttons}>
                  <Button onClick={() => router.push(p?.applyUrl)} className={styles.apply_button}>Apply</Button>
                  <Button onClick={() => handClick(p?.id)} className={styles.view_button}>View</Button>
                </div>
              </div>
            ))}
          </div>
        ))
      ) : (
        <div className={styles.noJobs}>
          <p >No jobs available</p>
        </div>
      )}
    </Container>
  )
}

export default DisplayJobsComponent