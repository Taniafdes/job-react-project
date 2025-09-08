import React from 'react'
import { Row, Col, Container } from 'react-bootstrap';
import styles from './search.module.css';
import { Button, Checkbox, Form, Input, Select } from 'antd';
import DisplayComponent from '../display/DisplayComponent';
import DisplayJobsComponent from '../displayJobs/DisplayJobsComponent';
const { Option } = Select;


function SearchComponent() {


    const [filters, setFilters] = React.useState({ search: "" });

    const [jobs, setJobs] = React.useState([]);
    React.useEffect(() => {
        async function fetchJobs() {
            try {
                const res = await fetch("/api/jobs");
                const data = await res.json();
                setJobs(data);
            } catch (err) {
                console.error("Failed to fetch jobs", err);
            }
        }
        fetchJobs();
    }, []);

    const departments = [...new Set(jobs.map((j) => j.department?.title))];
    const locations = [...new Set(jobs.map((j) => j.location?.title))];
    const funcs = [...new Set(jobs.map((j) => j.function?.title))];

    return (
        <section className={styles.search}>
            <Container>
                <h4>List</h4>
                <div className={styles.search_bar}>
                    <Form
                        name="basic"
                        initialValues={{ remember: true }}
                    >
                        <Form.Item
                            name="search"
                        >
                            <Input placeholder='Search for Job' value={filters.search}
                                onChange={(e) =>
                                    setFilters({ ...filters, search: e.target.value })
                                } />
                        </Form.Item>

                        <Row>
                            <Col md={4}>
                                <Form.Item name="department" >
                                    <Select
                                        placeholder="Department"
                                        onChange={(value) =>
                                            setFilters({ ...filters, department: value || "" })
                                        }
                                        allowClear
                                    >
                                        {departments && departments?.map((x, y) => (
                                            <Option value={x}>{x}</Option>
                                        ))}

                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col md={4}>
                                <Form.Item name="location" >
                                    <Select
                                        placeholder="Location"
                                        allowClear
                                        onChange={(value) =>
                                            setFilters({ ...filters, location: value || "" })
                                        }
                                    >
                                        {locations && locations?.map((x, y) => (
                                            <Option key={y} value={x}>{x}</Option>
                                        ))}

                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col md={4}>
                                <Form.Item name="function">
                                    <Select
                                        placeholder="Function"
                                        allowClear
                                        onChange={(value) =>
                                            setFilters({ ...filters, function: value || "" })
                                        }
                                    >
                                        {funcs && funcs?.map((x, y) => (
                                            <Option value={x}>{x}</Option>
                                        ))}
                                    </Select>
                                </Form.Item>
                            </Col>
                        </Row>
                    </Form>

                </div>



            </Container>
            <DisplayComponent filters={filters} />
            <DisplayJobsComponent filters={filters} />
        </section>
    )
}

export default SearchComponent