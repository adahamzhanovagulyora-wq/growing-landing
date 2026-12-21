const developer = {
  name: "Гулёра",
  position: "JavaScript Developer",
  age: 18,
  projectCount: 7,
  monthsLearning: 10,
  isAvailable: true,
  status: "Учусь и работаю",
  contacts: {
    email: "gulyora@example.com",
    phone: "+996 555 123 456",
    city: "Бишкек",
    telegram: "@student_demo"
  },
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

function createSkillTag(skill) {
  const tag = document.createElement("span");
  tag.classList.add("skill-tag");
  tag.textContent = skill;
  return tag;
}

function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  container.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    container.appendChild(createSkillTag(skills[i]));
  }
}

export function initDeveloper() {
  document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
  document.querySelector("#developer-position").textContent = developer.position;
  document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
  document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;
  document.querySelector("#stat-projects").textContent = developer.projectCount;
  document.querySelector("#stat-experience").textContent = developer.monthsLearning;
  document.querySelector("#skills-count").textContent = developer.skills.length;

  if (developer.isAvailable === true) {
    document.querySelector("#developer-availability").textContent = "Открыт к новым проектам";
  } else {
    document.querySelector("#developer-availability").textContent = "Сейчас не принимаю проекты";
  }

  renderSkills(developer.skills);
}