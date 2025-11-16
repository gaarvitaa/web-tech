// Application State
let currentUser = null;
let currentCourse = null;
let userAnswers = [];

// Login validation and handling
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const usernameError = document.getElementById("usernameError");
  const emailError = document.getElementById("emailError");

  let isValid = true;

  // Validate username
  if (username.length < 4) {
    usernameError.style.display = "block";
    isValid = false;
  } else {
    usernameError.style.display = "none";
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    emailError.style.display = "block";
    isValid = false;
  } else {
    emailError.style.display = "none";
  }

  if (isValid) {
    currentUser = { username, email };
    showSuccessModal();
  }
});

function showSuccessModal() {
  const modal = document.getElementById("successModal");
  modal.classList.add("active");

  setTimeout(() => {
    modal.classList.remove("active");
    showCatalog();
  }, 2000);
}

function showCatalog() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("catalogPage").style.display = "block";

  // Update user info
  const initials = currentUser.username.substring(0, 2).toUpperCase();
  document.getElementById("userAvatar").textContent = initials;
  document.getElementById("userName").textContent = currentUser.username;

  // Load courses
  loadCourses();
}

function loadCourses(filter = "All") {
  const grid = document.getElementById("coursesGrid");
  const filteredCourses =
    filter === "All" ? courses : courses.filter((c) => c.category === filter);

  grid.innerHTML = filteredCourses
    .map(
      (course) => `
        <div class="course-card" onclick="viewCourse(${course.id})">
            <div class="course-header">
                <span class="course-category">${course.category}</span>
                <div style="font-size: 64px;">${course.icon}</div>
            </div>
            <div class="course-body">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <button class="btn-view">View Course</button>
            </div>
        </div>
    `
    )
    .join("");
}

function filterCourses(category) {
  // Update active button
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
    if (
      btn.textContent.includes(category) ||
      (category === "All" && btn.textContent === "All Courses")
    ) {
      btn.classList.add("active");
    }
  });

  loadCourses(category);
}

function viewCourse(courseId) {
  currentCourse = courses.find((c) => c.id === courseId);

  document.getElementById("catalogPage").style.display = "none";
  document.getElementById("detailPage").style.display = "block";

  // Update user info
  const initials = currentUser.username.substring(0, 2).toUpperCase();
  document.getElementById("userAvatar2").textContent = initials;
  document.getElementById("userName2").textContent = currentUser.username;

  // Load course details
  document.getElementById("courseTitle").textContent = currentCourse.title;
  document.getElementById("courseSubtitle").textContent =
    currentCourse.description;
  document.getElementById("courseOverview").textContent =
    currentCourse.overview;

  // Instructor info
  document.getElementById("instructorAvatar").textContent =
    currentCourse.instructor.avatar;
  document.getElementById("instructorName").textContent =
    currentCourse.instructor.name;
  document.getElementById("instructorTitle").textContent =
    currentCourse.instructor.title;

  // Resources
  const resourcesList = document.getElementById("resourcesList");
  resourcesList.innerHTML = currentCourse.resources
    .map(
      (resource) => `
        <a href="#" class="resource-item">
            <span class="resource-icon">${resource.icon}</span>
            <span>${resource.name}</span>
        </a>
    `
    )
    .join("");
}

function backToCatalog() {
  document.getElementById("detailPage").style.display = "none";
  document.getElementById("quizPage").style.display = "none";
  document.getElementById("catalogPage").style.display = "block";
  document.getElementById("resultsModal").classList.remove("active");
}

function startQuiz() {
  document.getElementById("detailPage").style.display = "none";
  document.getElementById("quizPage").style.display = "block";

  // Update user info
  const initials = currentUser.username.substring(0, 2).toUpperCase();
  document.getElementById("userAvatar3").textContent = initials;
  document.getElementById("userName3").textContent = currentUser.username;

  // Reset answers
  userAnswers = new Array(currentCourse.quiz.length).fill(null);

  // Load quiz
  document.getElementById(
    "quizTitle"
  ).textContent = `${currentCourse.title} - Quiz`;
  document.getElementById(
    "quizProgress"
  ).textContent = `${currentCourse.quiz.length} Questions`;

  const container = document.getElementById("questionsContainer");
  container.innerHTML = currentCourse.quiz
    .map(
      (q, index) => `
        <div class="question-card">
            <div class="question-number">Question ${index + 1} of ${
        currentCourse.quiz.length
      }</div>
            <div class="question-text">${q.question}</div>
            <div class="options">
                ${q.options
                  .map(
                    (option, optIndex) => `
                    <div class="option" onclick="selectOption(${index}, ${optIndex})">
                        ${option}
                    </div>
                `
                  )
                  .join("")}
            </div>
        </div>
    `
    )
    .join("");
}

function selectOption(questionIndex, optionIndex) {
  userAnswers[questionIndex] = optionIndex;

  // Update UI
  const questionCard =
    document.querySelectorAll(".question-card")[questionIndex];
  const options = questionCard.querySelectorAll(".option");

  options.forEach((opt, idx) => {
    opt.classList.remove("selected");
    if (idx === optionIndex) {
      opt.classList.add("selected");
    }
  });
}

function submitQuiz() {
  // Check if all questions answered
  if (userAnswers.includes(null)) {
    alert("Please answer all questions before submitting.");
    return;
  }

  // Calculate score
  let correct = 0;
  currentCourse.quiz.forEach((q, index) => {
    if (userAnswers[index] === q.correct) {
      correct++;
    }
  });

  const percentage = Math.round((correct / currentCourse.quiz.length) * 100);

  // Show correct answers
  const questionCards = document.querySelectorAll(".question-card");
  questionCards.forEach((card, qIndex) => {
    const options = card.querySelectorAll(".option");
    options.forEach((opt, optIndex) => {
      opt.onclick = null;
      opt.classList.remove("selected");

      if (optIndex === currentCourse.quiz[qIndex].correct) {
        opt.classList.add("correct");
      } else if (
        optIndex === userAnswers[qIndex] &&
        optIndex !== currentCourse.quiz[qIndex].correct
      ) {
        opt.classList.add("incorrect");
      }
    });
  });

  // Hide submit button
  document.querySelector(".quiz-actions").style.display = "none";

  // Show results modal
  setTimeout(() => {
    document.getElementById("scoreCircle").textContent = `${percentage}%`;
    document.getElementById(
      "scoreMessage"
    ).textContent = `You got ${correct} out of ${currentCourse.quiz.length} questions correct!`;
    document.getElementById("resultsModal").classList.add("active");
  }, 1000);
}

function logout() {
  currentUser = null;
  currentCourse = null;
  userAnswers = [];

  document.getElementById("catalogPage").style.display = "none";
  document.getElementById("detailPage").style.display = "none";
  document.getElementById("quizPage").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
  document.getElementById("resultsModal").classList.remove("active");

  // Reset form
  document.getElementById("loginForm").reset();
}
