// Property data from JSON - Updated with better image URLs
const propertyData = {
    "company": {
        "name": "Shree Shyam Property",
        "tagline": "Your Dreams, Our Foundation",
        "description": "Leading real estate company providing premium residential and commercial properties with expert guidance and exceptional service.",
        "contact": {
            "phone": "+91 98765 43210",
            "email": "info@shreeshyamproperty.com",
            "address": "123 Business District, Metro City, India"
        }
    },
    "properties": [
        {
            "id": 1,
            "title": "Luxury Villa Paradise",
            "type": "Villa",
            "price": "₹2,50,00,000",
            "priceValue": 25000000,
            "location": "Banjara Hills, Hyderabad",
            "bedrooms": 4,
            "bathrooms": 3,
            "area": "3500 sq ft",
            "image": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            "features": ["Swimming Pool", "Garden", "Parking", "Security"],
            "description": "Stunning 4BHK villa with modern amenities in prime location"
        },
        {
            "id": 2,
            "title": "Modern Apartment Tower",
            "type": "Apartment",
            "price": "₹85,00,000",
            "priceValue": 8500000,
            "location": "Gachibowli, Hyderabad",
            "bedrooms": 3,
            "bathrooms": 2,
            "area": "1800 sq ft",
            "image": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            "features": ["Gym", "Clubhouse", "Elevator", "Balcony"],
            "description": "Contemporary 3BHK apartment with city skyline views"
        },
        {
            "id": 3,
            "title": "Commercial Office Space",
            "type": "Commercial",
            "price": "₹1,20,00,000",
            "priceValue": 12000000,
            "location": "HITEC City, Hyderabad",
            "bedrooms": 0,
            "bathrooms": 2,
            "area": "2500 sq ft",
            "image": "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            "features": ["AC", "Parking", "Security", "Elevator"],
            "description": "Premium office space in IT corridor with modern facilities"
        },
        {
            "id": 4,
            "title": "Cozy Family Home",
            "type": "House",
            "price": "₹75,00,000",
            "priceValue": 7500000,
            "location": "Jubilee Hills, Hyderabad",
            "bedrooms": 3,
            "bathrooms": 2,
            "area": "2200 sq ft",
            "image": "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            "features": ["Garden", "Parking", "Storage", "Terrace"],
            "description": "Perfect family home with spacious rooms and garden"
        },
        {
            "id": 5,
            "title": "Penthouse Suite",
            "type": "Penthouse",
            "price": "₹5,00,00,000",
            "priceValue": 50000000,
            "location": "Film Nagar, Hyderabad",
            "bedrooms": 5,
            "bathrooms": 4,
            "area": "4500 sq ft",
            "image": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            "features": ["Terrace", "Jacuzzi", "Gym", "Premium Finishes"],
            "description": "Ultra-luxury penthouse with panoramic city views"
        },
        {
            "id": 6,
            "title": "Affordable Housing",
            "type": "Apartment",
            "price": "₹45,00,000",
            "priceValue": 4500000,
            "location": "Kukatpally, Hyderabad",
            "bedrooms": 2,
            "bathrooms": 1,
            "area": "950 sq ft",
            "image": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            "features": ["Balcony", "Security", "Parking", "Lift"],
            "description": "Budget-friendly 2BHK apartment for first-time buyers"
        }
    ],
    "services": [
        {
            "title": "Property Buying",
            "description": "Expert assistance in finding and purchasing your dream property",
            "icon": "🏠"
        },
        {
            "title": "Property Selling",
            "description": "Maximize your property value with our professional selling services",
            "icon": "💰"
        },
        {
            "title": "Rental Services",
            "description": "Complete rental management and tenant screening services",
            "icon": "🔑"
        },
        {
            "title": "Legal Assistance",
            "description": "Comprehensive legal support for all property transactions",
            "icon": "⚖️"
        },
        {
            "title": "Property Valuation",
            "description": "Accurate property assessment and market analysis",
            "icon": "📊"
        },
        {
            "title": "Investment Advisory",
            "description": "Strategic guidance for property investment decisions",
            "icon": "📈"
        }
    ],
    "team": [
        {
            "name": "Rajesh Sharma",
            "role": "Founder & CEO",
            "experience": "15+ years",
            "image": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
        },
        {
            "name": "Priya Patel",
            "role": "Senior Property Consultant",
            "experience": "12+ years",
            "image": "https://images.unsplash.com/photo-1494790108755-2616c6d4bb8d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
        },
        {
            "name": "Amit Kumar",
            "role": "Legal Advisor",
            "experience": "10+ years",
            "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
        }
    ],
    "testimonials": [
        {
            "name": "Sneha Reddy",
            "text": "Excellent service! They helped me find my dream home within budget. Highly recommended!",
            "rating": 5
        },
        {
            "name": "Vikram Singh",
            "text": "Professional team with great market knowledge. Made property selling so easy.",
            "rating": 5
        },
        {
            "name": "Meera Krishnan",
            "text": "Outstanding support throughout the entire buying process. Trustworthy and reliable.",
            "rating": 5
        }
    ]
};

// Global variables
let currentTestimonial = 0;
let filteredProperties = [...propertyData.properties];
let currentView = 'grid';
let isLoading = false;
let typingInterval;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize loading screen
    initializeLoadingScreen();
    
    // Initialize all components after loading
    setTimeout(() => {
        initializeNavigation();
        initializeHeroAnimations();
        initializeScrollAnimations();
        initializePropertySection();
        initializeCalculators();
        initializeServices();
        initializeTeamSection();
        initializeTestimonials();
        initializeContactForm();
        initializeChatWidget();
        initializeScrollToTop();
        initializeModal();
        initializeSearchFilters();
        
        // Hide loading screen
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.classList.add('hidden');
    }, 3000);
});

// Loading Screen Animation
function initializeLoadingScreen() {
    const progress = document.querySelector('.loader-progress');
    let width = 0;
    
    const interval = setInterval(() => {
        width += Math.random() * 10;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
        }
        progress.style.width = width + '%';
    }, 100);
}

// Navigation Functions
function initializeNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Sticky header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    
                    // Close mobile menu
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    
                    // Update active link
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });
}

// Hero Section Animations - Fixed typing animation
function initializeHeroAnimations() {
    // Typing animation - Fixed
    const typingElement = document.querySelector('.typing-text');
    const text = typingElement.getAttribute('data-text');
    let index = 0;
    let isDeleting = false;
    
    function typeText() {
        if (!isDeleting && index < text.length) {
            typingElement.textContent = text.substring(0, index + 1);
            index++;
            setTimeout(typeText, 100);
        } else if (!isDeleting && index === text.length) {
            setTimeout(() => {
                isDeleting = true;
                typeText();
            }, 2000);
        } else if (isDeleting && index > 0) {
            typingElement.textContent = text.substring(0, index - 1);
            index--;
            setTimeout(typeText, 50);
        } else if (isDeleting && index === 0) {
            isDeleting = false;
            setTimeout(typeText, 500);
        }
    }
    
    setTimeout(typeText, 1000);
    
    // Animated counters
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current);
            }, 20);
        });
    }
    
    // Start counter animation when hero section is visible
    const heroSection = document.getElementById('home');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(heroSection);
    
    // Button ripple effects - Fixed cleanup
    const heroButtons = document.querySelectorAll('.hero-btn');
    heroButtons.forEach(button => {
        button.addEventListener('click', createRipple);
    });
    
    // Hero button actions
    document.getElementById('exploreBtn').addEventListener('click', () => {
        document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    });
    
    document.getElementById('virtualTourBtn').addEventListener('click', () => {
        showVirtualTourModal();
    });
}

// Ripple Effect Function - Fixed cleanup
function createRipple(event) {
    const button = event.currentTarget;
    const existingRipple = button.querySelector('.btn-ripple');
    if (existingRipple) {
        existingRipple.remove();
    }
    
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('btn-ripple');
    
    button.appendChild(circle);
    
    // Remove ripple after animation
    setTimeout(() => {
        if (circle.parentElement) {
            circle.remove();
        }
    }, 600);
}

// Scroll Animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.property-card, .service-card, .team-member, .contact-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                    entry.target.classList.add('animate');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Property Section Functions - Fixed with better image handling
function initializePropertySection() {
    renderProperties();
    
    // View toggle
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            viewButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentView = btn.getAttribute('data-view');
            updatePropertyView();
        });
    });
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterType = btn.getAttribute('data-filter');
            filterProperties(filterType);
        });
    });
    
    // Load more functionality
    document.getElementById('loadMoreBtn').addEventListener('click', loadMoreProperties);
}

function renderProperties() {
    const propertiesGrid = document.getElementById('propertiesGrid');
    propertiesGrid.innerHTML = '';
    
    filteredProperties.forEach((property, index) => {
        const propertyCard = createPropertyCard(property);
        propertyCard.style.animationDelay = `${index * 0.1}s`;
        propertiesGrid.appendChild(propertyCard);
    });
}

// Enhanced property card creation with better image handling
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.setAttribute('data-property-id', property.id);
    
    // Create fallback image URL
    const fallbackImage = `https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80`;
    
    card.innerHTML = `
        <div class="property-image">
            <img src="${property.image}" alt="${property.title}" loading="eager" onerror="this.onerror=null; this.src='${fallbackImage}'; this.classList.add('fallback-image');">
            <div class="property-overlay"></div>
            <div class="property-price">${property.price}</div>
            <div class="property-type">${property.type}</div>
            <div class="property-actions">
                <button class="btn btn--primary btn--sm view-details-btn" data-property-id="${property.id}">
                    View Details
                </button>
                <button class="btn btn--outline btn--sm wishlist-btn" data-property-id="${property.id}">
                    ❤️
                </button>
            </div>
        </div>
        <div class="property-info">
            <h3 class="property-title">${property.title}</h3>
            <p class="property-location">📍 ${property.location}</p>
            <div class="property-details">
                <span>${property.bedrooms > 0 ? property.bedrooms + ' BHK' : 'Commercial'}</span>
                <span>${property.bathrooms} Bath</span>
                <span>${property.area}</span>
            </div>
            <div class="property-features">
                ${property.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            <p class="property-description">${property.description}</p>
        </div>
    `;
    
    // Add event listeners to buttons
    const viewDetailsBtn = card.querySelector('.view-details-btn');
    const wishlistBtn = card.querySelector('.wishlist-btn');
    
    viewDetailsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPropertyModal(property.id);
    });
    
    wishlistBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToWishlist(property.id);
    });
    
    // Enhanced image loading with retry mechanism
    const img = card.querySelector('img');
    let retryCount = 0;
    const maxRetries = 2;
    
    const handleImageError = () => {
        if (retryCount < maxRetries) {
            retryCount++;
            setTimeout(() => {
                img.src = property.image + `&retry=${retryCount}`;
            }, 1000);
        } else {
            img.src = fallbackImage;
            img.classList.add('fallback-image');
            console.log(`Failed to load image for ${property.title}, using fallback`);
        }
    };
    
    img.addEventListener('error', handleImageError);
    
    // Preload image
    const preloadImg = new Image();
    preloadImg.onload = () => {
        img.src = property.image;
        img.classList.add('loaded');
    };
    preloadImg.onerror = handleImageError;
    preloadImg.src = property.image;
    
    return card;
}

function filterProperties(type) {
    if (type === 'all') {
        filteredProperties = [...propertyData.properties];
    } else {
        filteredProperties = propertyData.properties.filter(property => property.type === type);
    }
    renderProperties();
}

function updatePropertyView() {
    const propertiesGrid = document.getElementById('propertiesGrid');
    if (currentView === 'list') {
        propertiesGrid.classList.add('list-view');
    } else {
        propertiesGrid.classList.remove('list-view');
    }
}

function loadMoreProperties() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn.textContent = 'Loading...';
    loadMoreBtn.disabled = true;
    
    setTimeout(() => {
        // Simulate loading more properties
        const additionalProperties = [
            {
                id: 7,
                title: "Smart Home Villa",
                type: "Villa",
                price: "₹3,20,00,000",
                priceValue: 32000000,
                location: "Kondapur, Hyderabad",
                bedrooms: 4,
                bathrooms: 4,
                area: "4200 sq ft",
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                features: ["Smart Home", "Solar Panels", "Home Theater", "Wine Cellar"],
                description: "Ultra-modern smart villa with cutting-edge technology"
            }
        ];
        
        additionalProperties.forEach(property => {
            const propertyCard = createPropertyCard(property);
            document.getElementById('propertiesGrid').appendChild(propertyCard);
        });
        
        loadMoreBtn.textContent = 'Load More Properties';
        loadMoreBtn.disabled = false;
    }, 1500);
}

// Search Filters - Fixed
function initializeSearchFilters() {
    const searchBtn = document.getElementById('searchBtn');
    const searchTabs = document.querySelectorAll('.search-tab');
    
    // Search tab switching
    searchTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            searchTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
    
    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    
    // Real-time filtering
    const filters = ['locationFilter', 'typeFilter', 'priceFilter', 'bedroomsFilter'];
    filters.forEach(filterId => {
        const element = document.getElementById(filterId);
        if (element) {
            element.addEventListener('change', performSearch);
        }
    });
}

function performSearch() {
    const location = document.getElementById('locationFilter')?.value || '';
    const type = document.getElementById('typeFilter')?.value || '';
    const priceRange = document.getElementById('priceFilter')?.value || '';
    const bedrooms = document.getElementById('bedroomsFilter')?.value || '';
    
    let filtered = [...propertyData.properties];
    
    if (location) {
        filtered = filtered.filter(property => 
            property.location.toLowerCase().includes(location.toLowerCase())
        );
    }
    
    if (type) {
        filtered = filtered.filter(property => property.type === type);
    }
    
    if (priceRange) {
        const [min, max] = priceRange.split('-').map(Number);
        filtered = filtered.filter(property => {
            const price = property.priceValue;
            return price >= min && (max ? price <= max : true);
        });
    }
    
    if (bedrooms) {
        const bedroomCount = parseInt(bedrooms);
        filtered = filtered.filter(property => {
            if (bedroomCount === 4) {
                return property.bedrooms >= 4;
            }
            return property.bedrooms === bedroomCount;
        });
    }
    
    filteredProperties = filtered;
    renderProperties();
    
    // Show notification
    showNotification(`Found ${filtered.length} properties matching your criteria`, 'success');
    
    // Scroll to properties section
    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
}

// Calculator Functions - Fixed real-time updates
function initializeCalculators() {
    const calcTabs = document.querySelectorAll('.calc-tab');
    const calcPanels = document.querySelectorAll('.calc-panel');
    
    // Calculator tab switching
    calcTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const calcType = tab.getAttribute('data-calc');
            
            calcTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            calcPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === calcType + 'Calc') {
                    panel.classList.add('active');
                }
            });
        });
    });
    
    // EMI Calculator
    const calculateEmiBtn = document.getElementById('calculateEmi');
    if (calculateEmiBtn) {
        calculateEmiBtn.addEventListener('click', calculateEMI);
    }
    
    // Affordability Calculator
    const calculateAffordabilityBtn = document.getElementById('calculateAffordability');
    if (calculateAffordabilityBtn) {
        calculateAffordabilityBtn.addEventListener('click', calculateAffordability);
    }
    
    // ROI Calculator
    const calculateRoiBtn = document.getElementById('calculateRoi');
    if (calculateRoiBtn) {
        calculateRoiBtn.addEventListener('click', calculateROI);
    }
    
    // Auto-calculate on input change - Fixed
    const emiInputs = ['loanAmount', 'interestRate', 'loanTenure'];
    emiInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', debounce(calculateEMI, 500));
            element.addEventListener('change', calculateEMI);
        }
    });
    
    const affordabilityInputs = ['monthlyIncome', 'monthlyExpenses', 'downPayment'];
    affordabilityInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', debounce(calculateAffordability, 500));
            element.addEventListener('change', calculateAffordability);
        }
    });
    
    const roiInputs = ['propertyValue', 'monthlyRent', 'appreciation'];
    roiInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', debounce(calculateROI, 500));
            element.addEventListener('change', calculateROI);
        }
    });
    
    // Initial calculation
    calculateEMI();
}

function calculateEMI() {
    const loanAmountEl = document.getElementById('loanAmount');
    const interestRateEl = document.getElementById('interestRate');
    const loanTenureEl = document.getElementById('loanTenure');
    
    if (!loanAmountEl || !interestRateEl || !loanTenureEl) return;
    
    const principal = parseFloat(loanAmountEl.value) || 0;
    const rate = parseFloat(interestRateEl.value) / 100 / 12 || 0;
    const tenure = parseFloat(loanTenureEl.value) * 12 || 0;
    
    if (principal > 0 && rate > 0 && tenure > 0) {
        const emi = (principal * rate * Math.pow(1 + rate, tenure)) / (Math.pow(1 + rate, tenure) - 1);
        const totalAmount = emi * tenure;
        const totalInterest = totalAmount - principal;
        
        const emiAmountEl = document.getElementById('emiAmount');
        const totalInterestEl = document.getElementById('totalInterest');
        const totalAmountEl = document.getElementById('totalAmount');
        
        if (emiAmountEl) emiAmountEl.textContent = `₹${formatNumber(Math.round(emi))}`;
        if (totalInterestEl) totalInterestEl.textContent = `₹${formatNumber(Math.round(totalInterest))}`;
        if (totalAmountEl) totalAmountEl.textContent = `₹${formatNumber(Math.round(totalAmount))}`;
        
        animateNumbers();
    }
}

function calculateAffordability() {
    const monthlyIncomeEl = document.getElementById('monthlyIncome');
    const monthlyExpensesEl = document.getElementById('monthlyExpenses');
    const downPaymentEl = document.getElementById('downPayment');
    
    if (!monthlyIncomeEl || !monthlyExpensesEl || !downPaymentEl) return;
    
    const income = parseFloat(monthlyIncomeEl.value) || 0;
    const expenses = parseFloat(monthlyExpensesEl.value) || 0;
    const downPayment = parseFloat(downPaymentEl.value) || 0;
    
    const availableForEmi = (income - expenses) * 0.5; // 50% of surplus income
    const maxLoanAmount = availableForEmi * 12 * 20; // Assuming 20 years tenure
    const maxPropertyValue = maxLoanAmount + downPayment;
    
    const maxPropertyEl = document.getElementById('maxProperty');
    if (maxPropertyEl) {
        maxPropertyEl.textContent = `₹${formatNumber(Math.round(maxPropertyValue))}`;
    }
    animateNumbers();
}

function calculateROI() {
    const propertyValueEl = document.getElementById('propertyValue');
    const monthlyRentEl = document.getElementById('monthlyRent');
    const appreciationEl = document.getElementById('appreciation');
    
    if (!propertyValueEl || !monthlyRentEl || !appreciationEl) return;
    
    const propertyValue = parseFloat(propertyValueEl.value) || 0;
    const monthlyRent = parseFloat(monthlyRentEl.value) || 0;
    const appreciation = parseFloat(appreciationEl.value) || 0;
    
    const annualRent = monthlyRent * 12;
    const rentalYield = propertyValue > 0 ? (annualRent / propertyValue) * 100 : 0;
    const totalReturn = rentalYield + appreciation;
    
    const rentalYieldEl = document.getElementById('rentalYield');
    const totalReturnEl = document.getElementById('totalReturn');
    
    if (rentalYieldEl) rentalYieldEl.textContent = `${rentalYield.toFixed(1)}%`;
    if (totalReturnEl) totalReturnEl.textContent = `${totalReturn.toFixed(1)}%`;
    animateNumbers();
}

function formatNumber(num) {
    return num.toLocaleString('en-IN');
}

function animateNumbers() {
    const resultValues = document.querySelectorAll('.result-value');
    resultValues.forEach(value => {
        value.style.animation = 'none';
        value.offsetHeight; // Trigger reflow
        value.style.animation = 'numberGlow 0.5s ease';
    });
}

// Services Section
function initializeServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    
    propertyData.services.forEach((service, index) => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.style.animationDelay = `${index * 0.1}s`;
        
        serviceCard.innerHTML = `
            <div class="service-icon">${service.icon}</div>
            <h3 class="service-title">${service.title}</h3>
            <p class="service-description">${service.description}</p>
        `;
        
        servicesGrid.appendChild(serviceCard);
    });
}

// Team Section
function initializeTeamSection() {
    const teamGrid = document.getElementById('teamGrid');
    
    propertyData.team.forEach((member, index) => {
        const memberCard = document.createElement('div');
        memberCard.className = 'team-member';
        memberCard.style.animationDelay = `${index * 0.2}s`;
        
        const fallbackImage = `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80`;
        
        memberCard.innerHTML = `
            <img src="${member.image}" alt="${member.name}" class="team-avatar" onerror="this.onerror=null; this.src='${fallbackImage}';" loading="lazy">
            <h4 class="team-name">${member.name}</h4>
            <p class="team-role">${member.role}</p>
            <p class="team-experience">${member.experience}</p>
        `;
        
        teamGrid.appendChild(memberCard);
    });
}

// Testimonials Carousel
function initializeTestimonials() {
    const testimonialTrack = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('testimonialDots');
    
    // Create testimonial items
    propertyData.testimonials.forEach((testimonial, index) => {
        const testimonialItem = document.createElement('div');
        testimonialItem.className = `testimonial-item ${index === 0 ? 'active' : ''}`;
        
        const stars = '★'.repeat(testimonial.rating);
        
        testimonialItem.innerHTML = `
            <p class="testimonial-text">${testimonial.text}</p>
            <h4 class="testimonial-author">${testimonial.name}</h4>
            <div class="testimonial-rating">${stars}</div>
        `;
        
        testimonialTrack.appendChild(testimonialItem);
        
        // Create dots
        const dot = document.createElement('span');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToTestimonial(index));
        dotsContainer.appendChild(dot);
    });
    
    // Navigation buttons
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentTestimonial = currentTestimonial > 0 ? currentTestimonial - 1 : propertyData.testimonials.length - 1;
            updateTestimonial();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentTestimonial = currentTestimonial < propertyData.testimonials.length - 1 ? currentTestimonial + 1 : 0;
            updateTestimonial();
        });
    }
    
    // Auto-play testimonials
    setInterval(() => {
        currentTestimonial = currentTestimonial < propertyData.testimonials.length - 1 ? currentTestimonial + 1 : 0;
        updateTestimonial();
    }, 5000);
}

function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonial();
}

function updateTestimonial() {
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    
    testimonialItems.forEach((item, index) => {
        item.classList.toggle('active', index === currentTestimonial);
    });
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
    
    const track = document.getElementById('testimonialTrack');
    if (track) {
        track.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    }
}

// Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('contactName').value,
                phone: document.getElementById('contactPhone').value,
                email: document.getElementById('contactEmail').value,
                interest: document.getElementById('contactInterest').value,
                message: document.getElementById('contactMessage').value
            };
            
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.querySelector('span').textContent;
            
            submitBtn.querySelector('span').textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.querySelector('span').textContent = 'Message Sent!';
                contactForm.reset();
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                
                setTimeout(() => {
                    submitBtn.querySelector('span').textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }, 1500);
            
            // Add ripple effect
            createRipple(e);
        });
    }
    
    // Form validation animations
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => {
        control.addEventListener('focus', () => {
            control.parentElement.classList.add('focused');
        });
        
        control.addEventListener('blur', () => {
            if (!control.value) {
                control.parentElement.classList.remove('focused');
            }
        });
    });
}

// Chat Widget
function initializeChatWidget() {
    const chatBubble = document.querySelector('.chat-bubble');
    const chatPopup = document.getElementById('chatPopup');
    const chatClose = document.getElementById('chatClose');
    const chatSend = document.getElementById('chatSend');
    const chatInput = document.getElementById('chatInput');
    const chatBody = document.querySelector('.chat-body');
    
    if (chatBubble) {
        chatBubble.addEventListener('click', () => {
            chatPopup.classList.toggle('hidden');
        });
    }
    
    if (chatClose) {
        chatClose.addEventListener('click', () => {
            chatPopup.classList.add('hidden');
        });
    }
    
    if (chatSend) {
        chatSend.addEventListener('click', sendChatMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    function sendChatMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'chat-message user';
        userMessage.innerHTML = `<p>${message}</p>`;
        chatBody.appendChild(userMessage);
        
        chatInput.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'chat-message bot';
            botMessage.innerHTML = `<p>Thank you for your message! Our team will get back to you within 24 hours. Is there anything specific about our properties you'd like to know?</p>`;
            chatBody.appendChild(botMessage);
            
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 1000);
        
        chatBody.scrollTop = chatBody.scrollHeight;
    }
}

// Scroll to Top
function initializeScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// Modal Functions - Fixed
function initializeModal() {
    const modal = document.getElementById('propertyModal');
    const modalClose = document.getElementById('modalClose');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

function showPropertyModal(propertyId) {
    const property = propertyData.properties.find(p => p.id === propertyId);
    if (!property) return;
    
    const modal = document.getElementById('propertyModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    const fallbackImage = `https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80`;
    
    modalBody.innerHTML = `
        <div class="property-modal-content">
            <div class="property-modal-header">
                <img src="${property.image}" alt="${property.title}" class="property-modal-image" onerror="this.onerror=null; this.src='${fallbackImage}';" loading="eager">
                <div class="property-modal-info">
                    <h2>${property.title}</h2>
                    <p class="property-modal-location">📍 ${property.location}</p>
                    <div class="property-modal-price">${property.price}</div>
                </div>
            </div>
            <div class="property-modal-details">
                <div class="property-specs">
                    <div class="spec-item">
                        <strong>Type:</strong> ${property.type}
                    </div>
                    <div class="spec-item">
                        <strong>Bedrooms:</strong> ${property.bedrooms > 0 ? property.bedrooms + ' BHK' : 'Commercial Space'}
                    </div>
                    <div class="spec-item">
                        <strong>Bathrooms:</strong> ${property.bathrooms}
                    </div>
                    <div class="spec-item">
                        <strong>Area:</strong> ${property.area}
                    </div>
                </div>
                <div class="property-features-modal">
                    <h4>Features:</h4>
                    <div class="features-list">
                        ${property.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                    </div>
                </div>
                <div class="property-description-modal">
                    <h4>Description:</h4>
                    <p>${property.description}</p>
                </div>
                <div class="property-modal-actions">
                    <button class="btn btn--primary btn--lg schedule-btn" data-property-id="${property.id}">
                        Schedule Viewing
                    </button>
                    <button class="btn btn--outline btn--lg contact-agent-btn" data-property-id="${property.id}">
                        Contact Agent
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add event listeners to modal buttons
    const scheduleBtn = modalBody.querySelector('.schedule-btn');
    const contactBtn = modalBody.querySelector('.contact-agent-btn');
    
    if (scheduleBtn) {
        scheduleBtn.addEventListener('click', () => scheduleViewing(property.id));
    }
    
    if (contactBtn) {
        contactBtn.addEventListener('click', () => contactAgent(property.id));
    }
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('propertyModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function showVirtualTourModal() {
    const modal = document.getElementById('propertyModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
        <div class="virtual-tour-content">
            <h2>Virtual Property Tours</h2>
            <p>Experience our properties from the comfort of your home with our immersive virtual tours.</p>
            <div class="tour-features">
                <div class="tour-feature">
                    <div class="feature-icon">🏠</div>
                    <h4>360° Views</h4>
                    <p>Complete panoramic views of every room</p>
                </div>
                <div class="tour-feature">
                    <div class="feature-icon">📱</div>
                    <h4>Mobile Friendly</h4>
                    <p>Access tours on any device, anywhere</p>
                </div>
                <div class="tour-feature">
                    <div class="feature-icon">🎯</div>
                    <h4>Interactive</h4>
                    <p>Click on hotspots for detailed information</p>
                </div>
            </div>
            <div class="tour-actions">
                <button class="btn btn--primary btn--lg start-tour-btn">
                    Start Virtual Tour
                </button>
                <button class="btn btn--outline btn--lg browse-properties-btn">
                    Browse Properties
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners
    const startTourBtn = modalBody.querySelector('.start-tour-btn');
    const browseBtn = modalBody.querySelector('.browse-properties-btn');
    
    if (startTourBtn) {
        startTourBtn.addEventListener('click', startVirtualTour);
    }
    
    if (browseBtn) {
        browseBtn.addEventListener('click', closeModal);
    }
    
    modal.classList.remove('hidden');
}

// Property Actions
function addToWishlist(propertyId) {
    const property = propertyData.properties.find(p => p.id === propertyId);
    showNotification(`${property.title} added to wishlist!`, 'success');
}

function scheduleViewing(propertyId) {
    showNotification('Viewing scheduled! We will contact you shortly.', 'success');
    closeModal();
}

function contactAgent(propertyId) {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    closeModal();
}

function startVirtualTour() {
    showNotification('Virtual tour starting... Please wait.', 'info');
    closeModal();
}

// Enhanced Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimizations
function initializeIntersectionObservers() {
    // Enhanced lazy loading for images
    const images = document.querySelectorAll('img[loading="lazy"], img[loading="eager"]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize all intersection observers
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initializeIntersectionObservers, 4000);
});

// Enhanced notification styles
const notificationStyles = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    z-index: 10000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    max-width: 300px;
    border: 1px solid var(--color-border);
}

.notification.show {
    transform: translateX(0);
}

.notification--success {
    border-left: 4px solid var(--color-success);
}

.notification--error {
    border-left: 4px solid var(--color-error);
}

.notification--info {
    border-left: 4px solid var(--color-info);
}

.notification-content {
    padding: var(--space-16);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-12);
}

.notification-close {
    background: none;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    padding: var(--space-4);
    border-radius: var(--radius-sm);
    transition: background 0.3s ease;
    color: var(--color-text-secondary);
}

.notification-close:hover {
    background: var(--color-secondary);
}

.fallback-image {
    opacity: 0.8;
    filter: sepia(20%) hue-rotate(180deg);
}
`;

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);