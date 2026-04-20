
document.getElementById("signupForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const inputs = this.querySelectorAll("input");
  const user = {
    name: inputs[0].value,
    email: inputs[1].value,
    password: inputs[2].value
  };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup successful!");
  window.location.href = "login.html";
});


document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const inputs = this.querySelectorAll("input");
  const email = inputs[0].value;
  const password = inputs[1].value;

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (savedUser && savedUser.email === email && savedUser.password === password) {
    alert("Login successful");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials");
  }
});

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}


const categoryData = {
    music: [
        {
            title: "Chill Vibes",
            description: "Relaxing tunes for your downtime.",
            image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
        },
        {
            title: "Workout Energy",
            description: "High-energy tracks.",
            image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d"
        },
        {
            title: "Afro 9ja",
            description: "High-energy afro beats.",
            image: "https://i.pinimg.com/1200x/25/f8/2c/25f82ca03b6399baebefce0df44d5c19.jpg"
        }
    ],
    games: [
        {
            title: "Puzzle Challenge",
            description: "Solve puzzles.",
            image: "https://i.pinimg.com/1200x/02/b2/0d/02b20d8eb26216846398ff5eda5c0dee.jpg"
        }
    ]
};

const categoryIcons = {
    music: "🎵",
    games: "🎮"
};

const categoryTitles = {
    music: "Music",
    games: "Games"
};

const categoryButtons = document.querySelectorAll('.category-btn');
const itemsContainer = document.getElementById('items-container');
const currentCategory = document.getElementById('current-category');

function loadCategory(category) {
    itemsContainer.innerHTML = '';

    currentCategory.textContent =
        `${categoryIcons[category]} ${categoryTitles[category]}`;

    categoryData[category].forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';

        card.innerHTML = `
            <div class="item-image" style="background-image:url('${item.image}')"></div>
            <div class="item-content">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <button class="play-btn">Play</button>
            </div>
        `;

        itemsContainer.appendChild(card);
    });
}

categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        loadCategory(btn.dataset.category);
    });
});

// Load default
loadCategory("music");


function toggleMenu() {
    const menu = document.getElementById("dropdownMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// Close dropdown when clicking outside
window.addEventListener("click", function(e) {
    const menu = document.getElementById("dropdownMenu");
    const icon = document.querySelector(".user-icon");

    if (!icon.contains(e.target)) {
        menu.style.display = "none";
    }
});

// logout function (if not already added)
function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}