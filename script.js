let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
const companyInput = document.getElementById("companyInput");
const roleInput = document.getElementById("roleInput");
const dateInput = document.getElementById("dateInput");
const statusInput = document.getElementById("statusInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const jobList = document.getElementById("jobList");
const countText = document.getElementById("countText");
function saveJobs() { localStorage.setItem("jobs", JSON.stringify(jobs)); }
function showJobs() {
  countText.textContent = "Total Jobs Applied: " + jobs.length;
  const search = searchInput.value.toLowerCase();
  jobList.innerHTML = "";
  jobs.forEach((job, index) => {
    if (!job.company.toLowerCase().includes(search)) return;
    const li = document.createElement("li");
    li.innerHTML = `<b>${job.company}</b> - ${job.role}<br>${job.date} | ${job.status}<br><select onchange="changeStatus(${index}, this.value)"><option ${job.status=="Applied"?"selected":""}>Applied</option><option ${job.status=="Interview"?"selected":""}>Interview</option><option ${job.status=="Rejected"?"selected":""}>Rejected</option><option ${job.status=="Selected"?"selected":""}>Selected</option></select> <button onclick="deleteJob(${index})">Delete</button>`;
    jobList.appendChild(li);
  });
}
function changeStatus(index, newStatus) { jobs[index].status = newStatus; saveJobs(); showJobs(); }
function deleteJob(index) { jobs.splice(index, 1); saveJobs(); showJobs(); }
addBtn.onclick = () => {
  if (!companyInput.value || !roleInput.value) { alert("Company aur Role bhar de"); return; }
  jobs.push({ company: companyInput.value, role: roleInput.value, date: dateInput.value, status: statusInput.value });
  saveJobs(); companyInput.value = ""; roleInput.value = ""; showJobs();
};
searchInput.oninput = showJobs;
showJobs();