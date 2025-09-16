let projects = JSON.parse(localStorage.getItem("projects")) || [];
function saveProjects() {
  localStorage.setItem("projects", JSON.stringify(projects));
  displayProjects();
}

function createProject() {
  let title = document.getElementById("title").value;
  let description = document.getElementById("description").value;
  let goal = parseInt(document.getElementById("goal").value);

  if (!title || !description || !goal) {
    alert("Please fill all fields!");
    return;
  }

  let project = { title, description, goal, raised: 0, updates: [] };
  projects.push(project);
  saveProjects();


  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("goal").value = "";
}

function contribute(index) {
  let amount = prompt("Enter contribution amount:");
  amount = parseInt(amount);

  if (isNaN(amount) || amount <= 0) return;

  projects[index].raised += amount;
  saveProjects();
}

function addUpdate(index) {
  let update = prompt("Enter project update:");
  if (update) {
    projects[index].updates.push(update);
    saveProjects();
  }
}

function displayProjects() {
  let container = document.getElementById("projects");
  container.innerHTML = "<h2>All Projects</h2>";

  projects.forEach((p, i) => {
    let percent = Math.min((p.raised / p.goal) * 100, 100);

    container.innerHTML += `
      <div class="project">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <p><b>Goal:</b> ₹${p.goal} | <b>Raised:</b> ₹${p.raised}</p>
        <div class="progress-bar">
          <div class="progress" style="width:${percent}%"></div>
        </div>
        <button onclick="contribute(${i})">Contribute</button>
        <button onclick="addUpdate(${i})">Add Update</button>
        <div class="updates">
          <b>Updates:</b>
          <ul>${p.updates.map(u => `<li>${u}</li>`).join("")}</ul>
        </div>
      </div>
    `;
  });
}
displayProjects();
