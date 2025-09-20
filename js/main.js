const cardDetails = [
  {
    name: "An Overview of Economic Systems",
    category: "Economics",
    icon: "language",
    img: "images/econ_soccer.png"
  },
  {
    name: "Early Human Evolution and Migration",
    category: "History",
    icon: "history_edu",
    img: "images/early_human_1.png"
  },
  {
    name: "What is Sociology?",
    category: "Sociology",
    icon: "conversation",
    img: "images/what_is_sociology.png"
  },
  {
    name: "Disruptions in the Immune System",
    category: "Biology",
    icon: "biotech",
    img: "images/disruptions_in_the_immune_system.png"
  },
  {
    name: `"Reading" to understand and respond`,
    category: "ELA",
    icon: "menu_book",
    img: "images/reading_to_understand_and_respond.png"
  },
  {
    name: "Atoms and Molecules",
    category: "Chemistry",
    icon: "labs",
    img: "images/atoms_and_molecules.png"
  },
  {
    name: "Carbon",
    category: "Chemistry",
    icon: "labs",
    img: "images/carbon.png"
  },
  {
    name: "Earth and Sky",
    category: "Astronomy",
    icon: "planet",
    img: "images/earth_and_sky.png"
  },
  {
    name: "Intro to data structures and algorithms",
    category: "Computer Science",
    icon: "function",
    img: "images/introduction_to_data_structures_and_algorithms.png"
  },
  {
    name: "Logical Statements",
    category: "Philosophy",
    icon: "book",
    img: "images/logical_statements.png"
  },
  {
    name: "Microeconomics & Macroeconomics",
    category: "Economics",
    icon: "language",
    img: "images/microeconomics_and_macroeconomics.png"
  },
  {
    name: "Overview of Anatomy & Physiology",
    category: "Health",
    icon: "health_and_safety",
    img: "images/overview_of_anatomy_and_physiology.png"
  },
  {
    name: "The \"Long-Haired\" Comets",
    category: "Astronomy",
    icon: "planet",
    img: "images/the_long_haired_comets.png"
  },
  {
    name: "The Ancient Roman Economy",
    category: "History",
    icon: "history_edu",
    img: "images/roman_econ.png"
  },
  {
    name: "Theories of Self-Development",
    category: "Psychology",
    icon: "psychology",
    img: "images/theories_of_self_development.png"
  },
  {
    name: "What is Learning?",
    category: "Psychology",
    icon: "psychology",
    img: "images/what_is_learning.png"
  }
];



document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('card-container');

  // Create cards
  cardDetails.forEach(card => {
    const cardEl = document.createElement('div');
    cardEl.className = "card relative cursor-pointer group flex flex-col justify-between border border-primary rounded-3xl overflow-hidden"; 
    cardEl.setAttribute('data-category', card.category);
    
    cardEl.innerHTML = `
      <!-- Top content -->
      <div class="p-5 flex-shrink-0 mb-4">
        <div class="flex mb-2.5">
          <p class="text-primary text-lg flex items-center gap-1">
            <span class="material-symbols-outlined">${card.icon}</span> ${card.category}
          </p>
        </div>
        <h3 class="relative inline-block text-xl font-semibold 
                   after:content-[''] after:absolute after:left-0 after:-bottom-1 
                   after:w-0 after:h-[2px] after:bg-gray-950 
                   after:transition-all after:duration-300 
                   group-hover:after:w-full">
          ${card.name}
        </h3>
      </div>

      <!-- Image at bottom -->
      <div class="w-full relative overflow-hidden">
        <img src="${card.img}" loading="lazy" class="w-full h-48 object-cover group-hover:scale-110 transition-all duration-300 ease-in-out" alt="${card.name}">
      </div>

      <!-- Overlay -->
      <div class="overlay hidden absolute inset-0 bg-[#333] bg-opacity-90 flex justify-center items-center">
        <div class="p-3.5 space-y-3.5 text-center">
          <h3 class="text-white mb-5 font-semibold text-xl">What personalization do you want to explore?</h3>
          <a href="#" class="bg-white self-start text-sm flex gap-2 items-center px-7 py-3 rounded-full font-[500] cursor-pointer">Middle schooler who likes 🎵</a>
          <a href="#" class="bg-white self-start text-sm flex gap-2 items-center px-7 py-3 rounded-full font-[500] cursor-pointer">High schooler who likes ⚽️</a>
        </div>
      </div>
    `;

    // Overlay toggle
    cardEl.addEventListener('click', () => {
      document.querySelectorAll('.overlay').forEach(o => {
        if (o !== cardEl.querySelector('.overlay')) o.classList.add('hidden');
      });
      const overlay = cardEl.querySelector('.overlay');
      overlay.classList.toggle('hidden');
    });

    container.appendChild(cardEl);
  });

  // --- FILTER LOGIC ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.card'); // now cards exist

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove 'active' from all buttons
      filterButtons.forEach(b => b.classList.remove('active', 'bg-gray-800', 'text-white'));
      
      // Add 'active' to clicked button
      btn.classList.add('active', 'bg-gray-800', 'text-white');

      const category = btn.textContent.trim();

      cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category').trim(); 
        if(category === "All" || cardCategory === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

 const modal = document.querySelector('.video-modal');
    const playBtn = document.getElementById('play-btn');

    // Open modal
    playBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
    });

    // Close modal when clicking outside video
    modal.addEventListener('click', (e) => {
        const videoContainer = modal.querySelector('div'); // the inner div containing video
        if (!videoContainer.contains(e.target)) {
            modal.classList.add('hidden');
        }
    });
});

