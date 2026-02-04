// Pathways → Tracks → Subjects → Careers
const pathways = {
  "STEM": {
    "Pure Science": {
      "Core Mathematics": ["Actuarial Science", "Engineering", "Data Science"],
      "Biology": ["Medicine", "Nursing", "Pharmacy", "Environmental Science"],
      "Chemistry": ["Chemical Engineering", "Pharmacy", "Food Technology"],
      "Physics": ["Engineering", "Aviation", "Architecture"]
    },
    "Applied Sciences": {
      "Agriculture": ["Agronomy", "Veterinary Science", "Agri-business"],
      "Computer Studies": ["Software Development", "Data Science", "Cybersecurity"],
      "Home Science": ["Nutrition", "Interior Design", "Fashion Technology"],
      "Business Studies": ["Accounting", "Entrepreneurship", "Economics"],
      "Aviation": ["Pilot", "Aeronautical Engineering"],
      "Electricity": ["Electrical Engineering", "Technician"],
      "General Science": ["Science Education", "Lab Technician"],
      "Marine and Fisheries": ["Marine Biology", "Fisheries Management"]
    },
    "Technical Studies": {
      "Aviation": ["Pilot", "Aircraft Maintenance"],
      "Art and Design": ["Graphic Design", "Industrial Design"],
      "Woodwork": ["Carpentry", "Furniture Design"],
      "Metal Work": ["Welding", "Mechanical Engineering"],
      "Electricity": ["Electrical Engineering", "Technician"],
      "Building and Construction": ["Civil Engineering", "Architecture"]
    }
  },
  "Social Sciences": {
    "Languages and Literature": {
      "English": ["Teaching", "Writing", "Communication"],
      "Kiswahili": ["Translation", "Teaching", "Media"],
      "French/German/Other": ["Diplomacy", "Translation", "International Relations"],
      "Literature in English": ["Author", "Critic", "Teaching"],
      "Literature in Kiswahili": ["Author", "Critic", "Teaching"]
    },
    "Humanities and Business Studies": {
      "Business Studies": ["Accounting", "Entrepreneurship", "Economics"],
      "History": ["Law", "Political Science", "Archaeology"],
      "Geography": ["Urban Planning", "Environmental Management", "Tourism"],
      "Religious Education (IRE/CRE)": ["Clergy", "Teaching", "Community Development"]
    }
  },
  "Arts and Sports Science": {
    "Arts": {
      "Language and Literature": ["Author", "Journalist", "Teacher"],
      "Music": ["Performer", "Producer", "Music Teacher"],
      "Film and Theatre": ["Actor", "Director", "Scriptwriter"],
      "Fine Arts / Visual Arts": ["Painter", "Animator", "Designer"],
      "Dance": ["Choreographer", "Performer"]
    },
    "Sports": {
      "Physical Education": ["Sports Coach", "Trainer"],
      "Sports Science": ["Sports Analyst", "Physiologist"],
      "Health Science / Nutrition": ["Nutritionist", "Dietician", "Health Educator"]
    }
  }
};

// DOM elements
const pathwaySelect = document.getElementById("pathwaySelect");
const trackSelect = document.getElementById("trackSelect");
const subjectSelect = document.getElementById("subjectSelect");
const careerOutput = document.getElementById("careerOutput");

// Populate pathways
Object.keys(pathways).forEach(path => {
  let option = document.createElement("option");
  option.value = path;
  option.textContent = path;
  pathwaySelect.appendChild(option);
});

// Update tracks
pathwaySelect.addEventListener("change", function() {
  trackSelect.innerHTML = '<option value="">-- Select Track --</option>';
  subjectSelect.innerHTML = '<option value="">-- Select Subject --</option>';
  careerOutput.innerHTML = "<strong>Careers will appear here...</strong>";
  if (this.value) {
    Object.keys(pathways[this.value]).forEach(track => {
      let option = document.createElement("option");
      option.value = track;
      option.textContent = track;
      trackSelect.appendChild(option);
    });
  }
});

// Update subjects
trackSelect.addEventListener("change", function() {
  subjectSelect.innerHTML = '<option value="">-- Select Subject --</option>';
  careerOutput.innerHTML = "<strong>Careers will appear here...</strong>";
  if (this.value) {
    Object.keys(pathways[pathwaySelect.value][this.value]).forEach(subject => {
      let option = document.createElement("option");
      option.value = subject;
      option.textContent = subject;
      subjectSelect.appendChild(option);
    });
  }
});

// Show careers
subjectSelect.addEventListener("change", function() {
  careerOutput.innerHTML = "";
  if (this.value) {
    let careers = pathways[pathwaySelect.value][trackSelect.value][this.value];
    careerOutput.innerHTML = "<h3>Possible Careers:</h3><ul>" +
      careers.map(c => `<li>${c}</li>`).join("") +
      "</ul>";
  }
});