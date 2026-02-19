
const jobs = [
    { title: "Frontend Developer", company: "TechCorp", location: "Remote", type: "Full-Time", experience: "Mid", salary: "$80,000" },
    { title: "Backend Developer", company: "InnovateX", location: "New York", type: "Full-Time", experience: "Senior", salary: "$95,000" },
    { title: "UI/UX Designer", company: "DesignHub", location: "London", type: "Part-Time", experience: "Entry", salary: "$70,000" },
    { title: "Full Stack Developer", company: "CodeBase", location: "Remote", type: "Full-Time", experience: "Mid", salary: "$90,000" },
    { title: "Project Manager", company: "TechCorp", location: "New York", type: "Full-Time", experience: "Senior", salary: "$110,000" }
];

// DOM Elements
const jobResults = document.querySelector(".job-results");
const searchInputs = document.querySelectorAll(".hero .search-bar input");
const searchBtn = document.querySelector(".hero .search-bar button");
const filterSelects = document.querySelectorAll(".filters select");
const applyFilterBtn = document.querySelector(".apply-filter");

// Function to render job cards
function renderJobs(jobList) {
    jobResults.innerHTML = "";

    if (jobList.length === 0) {
        jobResults.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    jobList.forEach(job => {
        const card = document.createElement("div");
        card.classList.add("job-card");
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p class="company">${job.company}</p>
            <p class="location">${job.location}</p>
            <p class="salary">${job.salary}</p>
            <button onclick="applyJob('${job.title}')">Apply Now</button>
        `;
        jobResults.appendChild(card);
    });
}

// Apply / Save Job Function
function applyJob(title) {
    alert(`You applied for "${title}" successfully!`);
}

// Search function
function searchJobs() {
    const keyword = searchInputs[0].value.toLowerCase();
    const locationKeyword = searchInputs[1].value.toLowerCase();

    const filteredJobs = jobs.filter(job => {
        const matchesKeyword = job.title.toLowerCase().includes(keyword) || job.company.toLowerCase().includes(keyword);
        const matchesLocation = locationKeyword === "" || job.location.toLowerCase().includes(locationKeyword);
        return matchesKeyword && matchesLocation;
    });

    renderJobs(filteredJobs);
}

// Filter function
function applyFilters() {
    const jobType = filterSelects[0].value;
    const experience = filterSelects[1].value;
    const salaryRange = filterSelects[2].value;

    let filteredJobs = jobs;

    if (jobType !== "All") filteredJobs = filteredJobs.filter(job => job.type === jobType);
    if (experience !== "All") filteredJobs = filteredJobs.filter(job => job.experience === experience);
    if (salaryRange !== "Any") {
        filteredJobs = filteredJobs.filter(job => {
            const salary = parseInt(job.salary.replace(/\D/g,''));
            if(salaryRange === "$0 - $50k") return salary <= 50000;
            if(salaryRange === "$50k - $100k") return salary > 50000 && salary <= 100000;
            if(salaryRange === "$100k+") return salary > 100000;
            return true;
        });
    }

    renderJobs(filteredJobs);
}

// Event Listeners
searchBtn.addEventListener("click", searchJobs);
applyFilterBtn.addEventListener("click", applyFilters);

// Optional: Real-time search as user types
searchInputs.forEach(input => input.addEventListener("keyup", searchJobs));

// Initial render
renderJobs(jobs);

