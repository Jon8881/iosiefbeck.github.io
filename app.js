// Scroll Animation Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Trigger counter animation when about section is visible
      if (entry.target.id === 'about') {
        animateCounters();
      }
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Counter Animation
let countersAnimated = false;

function animateCounters() {
  if (countersAnimated) return;
  countersAnimated = true;
  
  const counters = document.querySelectorAll('.metric-value');
  
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };
    
    updateCounter();
  });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Close mobile menu if open
      document.getElementById('navMenu').classList.remove('active');
    }
  });
});

// Navbar Scroll Effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Chart.js Configuration
const chartColors = {
  primary: '#9d4edd',
  secondary: '#00d9ff',
  accent: '#ff006e',
  gradient1: '#1FB8CD',
  gradient2: '#FFC185',
  gradient3: '#B4413C',
  gradient4: '#ECEBD5'
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: '#e0e0e0',
        font: {
          family: 'Inter',
          size: 12
        }
      }
    },
    tooltip: {
      backgroundColor: 'rgba(10, 14, 39, 0.95)',
      titleColor: '#00d9ff',
      bodyColor: '#e0e0e0',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      padding: 12,
      displayColors: true,
      callbacks: {
        labelTextColor: function() {
          return '#e0e0e0';
        }
      }
    }
  }
};

// Clients by Year Chart
const clientsCtx = document.getElementById('clientsChart').getContext('2d');
const clientsChart = new Chart(clientsCtx, {
  type: 'bar',
  data: {
    labels: ['2022', '2023', '2024'],
    datasets: [{
      label: 'Клиенты',
      data: [12, 34, 58],
      backgroundColor: [
        chartColors.primary,
        chartColors.secondary,
        chartColors.accent
      ],
      borderRadius: 10,
      borderSkipped: false
    }]
  },
  options: {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#e0e0e0'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        }
      },
      x: {
        ticks: {
          color: '#e0e0e0'
        },
        grid: {
          display: false
        }
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart'
    }
  }
});

// Projects by Type Chart
const projectsCtx = document.getElementById('projectsChart').getContext('2d');
const projectsChart = new Chart(projectsCtx, {
  type: 'doughnut',
  data: {
    labels: ['AI-решения', 'UI/UX-дизайн', 'Автоматизация', 'SMM-сервисы'],
    datasets: [{
      data: [35, 25, 30, 10],
      backgroundColor: [
        chartColors.primary,
        chartColors.secondary,
        chartColors.accent,
        chartColors.gradient2
      ],
      borderWidth: 0,
      hoverOffset: 15
    }]
  },
  options: {
    ...chartOptions,
    cutout: '60%',
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 2000
    }
  }
});

// Average Budget Chart
const budgetCtx = document.getElementById('budgetChart').getContext('2d');
const budgetChart = new Chart(budgetCtx, {
  type: 'line',
  data: {
    labels: ['2022', '2023', '2024'],
    datasets: [{
      label: 'Средний бюджет (тыс. руб)',
      data: [50, 120, 280],
      borderColor: chartColors.secondary,
      backgroundColor: 'rgba(0, 217, 255, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointRadius: 6,
      pointBackgroundColor: chartColors.secondary,
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointHoverRadius: 8
    }]
  },
  options: {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#e0e0e0',
          callback: function(value) {
            return value + 'k';
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        }
      },
      x: {
        ticks: {
          color: '#e0e0e0'
        },
        grid: {
          display: false
        }
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart'
    }
  }
});

// Monthly Projects Chart
const monthlyCtx = document.getElementById('monthlyChart').getContext('2d');
const monthlyChart = new Chart(monthlyCtx, {
  type: 'line',
  data: {
    labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
    datasets: [{
      label: 'Проекты',
      data: [3, 5, 4, 7, 6, 9, 8, 10, 12, 11, 14, 8],
      borderColor: chartColors.primary,
      backgroundColor: 'rgba(157, 74, 237, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointRadius: 5,
      pointBackgroundColor: chartColors.primary,
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointHoverRadius: 7
    }]
  },
  options: {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#e0e0e0',
          stepSize: 2
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        }
      },
      x: {
        ticks: {
          color: '#e0e0e0'
        },
        grid: {
          display: false
        }
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart'
    }
  }
});

// Regions Chart
const regionsCtx = document.getElementById('regionsChart').getContext('2d');
const regionsChart = new Chart(regionsCtx, {
  type: 'bar',
  data: {
    labels: ['Россия', 'СНГ', 'Другие'],
    datasets: [{
      label: 'Процент клиентов',
      data: [60, 25, 15],
      backgroundColor: [
        chartColors.primary,
        chartColors.secondary,
        chartColors.accent
      ],
      borderRadius: 10,
      borderSkipped: false
    }]
  },
  options: {
    ...chartOptions,
    indexAxis: 'y',
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: '#e0e0e0',
          callback: function(value) {
            return value + '%';
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        }
      },
      y: {
        ticks: {
          color: '#e0e0e0'
        },
        grid: {
          display: false
        }
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart'
    }
  }
});

// Add pulse animation to charts on load
window.addEventListener('load', () => {
  const chartCards = document.querySelectorAll('.chart-card');
  chartCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.animation = 'pulse 0.5s ease';
    }, index * 100);
  });
});

// Add CSS animation for pulse
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.02); }
  }
`;
document.head.appendChild(style);

// Testimonials Carousel
let currentSlide = 0;
let autoPlayInterval;
const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('carouselDots');

// Calculate total slides based on viewport
function getTotalSlides() {
  const cards = document.querySelectorAll('.testimonial-card');
  const containerWidth = document.querySelector('.testimonials-carousel').offsetWidth;
  const cardWidth = cards[0].offsetWidth;
  const gap = 32; // 2rem gap
  const cardsPerView = Math.floor((containerWidth + gap) / (cardWidth + gap));
  return Math.max(1, cards.length - cardsPerView + 1);
}

function createDots() {
  const totalSlides = getTotalSlides();
  dotsContainer.innerHTML = '';
  
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function updateDots() {
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    if (index === currentSlide) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function goToSlide(index) {
  const totalSlides = getTotalSlides();
  currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
  
  const cards = document.querySelectorAll('.testimonial-card');
  const cardWidth = cards[0].offsetWidth;
  const gap = 32; // 2rem
  const offset = currentSlide * (cardWidth + gap);
  
  track.style.transform = `translateX(-${offset}px)`;
  updateDots();
}

function nextSlide() {
  const totalSlides = getTotalSlides();
  if (currentSlide < totalSlides - 1) {
    goToSlide(currentSlide + 1);
  } else {
    goToSlide(0); // Loop back to start
  }
}

function prevSlide() {
  const totalSlides = getTotalSlides();
  if (currentSlide > 0) {
    goToSlide(currentSlide - 1);
  } else {
    goToSlide(totalSlides - 1); // Loop to end
  }
}

function startAutoPlay() {
  stopAutoPlay();
  autoPlayInterval = setInterval(nextSlide, 5000);
}

function stopAutoPlay() {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
  }
}

// Event listeners
if (nextBtn && prevBtn) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    stopAutoPlay();
    startAutoPlay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    stopAutoPlay();
    startAutoPlay();
  });

  // Pause autoplay on hover
  const carousel = document.querySelector('.testimonials-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
  }

  // Initialize carousel
  window.addEventListener('load', () => {
    createDots();
    startAutoPlay();
  });

  // Recalculate on window resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      createDots();
      goToSlide(0);
    }, 250);
  });
}