export default async function handler(req, res) {
  const { search, department, location, function: func } = req.query;
    try {
    
       let jobs = await fetch(`${process.env.BASE_API_URL}/api/v1/jobs`);
    jobs = await jobs.json();
    
    let filtered = jobs;

    if (search) {
      filtered = filtered.filter((job) =>
        job.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (department) {
      filtered = filtered.filter(
        (job) => job.department?.title === department
      );
    }
    if (location) {
      filtered = filtered.filter((job) => job.location?.title === location);
    }
    if (func) {
      filtered = filtered.filter((job) => job.function?.title === func);
    }

    res.status(200).json(filtered);
  } 
  catch (error) {
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
}
