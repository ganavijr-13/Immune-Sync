// Global state management
let appState = {
    isLoggedIn: false,
    currentSection: 'dashboard',
    currentTab: 'overview',
    loginMethod: 'email',
    appointmentStep: 1,
    selectedVaccine: '',
    selectedProvider: '',
    selectedDate: null,
    selectedTime: '',
    userData: {
        name: 'Maanya',
        email: 'maanya@gmail.com',
        phone: '1234567890'
    }
};

// Load appointments from localStorage
function loadAppointmentsFromStorage() {
    const stored = localStorage.getItem('immuneMeAppointments');
    if (stored) {
        mockData.upcomingAppointments = JSON.parse(stored);
    }
}

// Save appointments to localStorage
function saveAppointmentsToStorage() {
    localStorage.setItem('immuneMeAppointments', JSON.stringify(mockData.upcomingAppointments));
}

// Mock data
const mockData = {
    upcomingVaccinations: [
        { name: "COVID-19 Booster", date: "Apr 15, 2025", status: "completed", priority: "high" },
        { name: "Flu Shot", date: "May 20, 2025", status: "completed", priority: "medium" },
        { name: "Tdap Booster", date: "Jun 5, 2024", status: "due", priority: "low" },
        { name: "Poliomyelitis Vaccine", date: "Sep 25, 2025", status: "reminder", priority: "high" },
        { name: "Hepatitis A", date: "Nov 10, 2025", status: "scheduled", priority: "high" },
        { name: "HPV", date: "Aug 10, 2025", status: "completed", priority: "high" },
        { name: "Varicella", date: "Oct 20, 2025", status: "scheduled", priority: "high" },
        { name: "DPT", date: "Oct 30, 2025", status: "scheduled", priority: "high" }
    ],
    
    recentActivity: [
        { action: "Received COVID-19 Vaccine", date: "Apr 15, 2025", location: "KRS Multispeciality Hospital" },
        { action: "Received Flu Shot", date: "May 10, 2025", location: "Ashraya Hospital" },
        { action: "Scheduled Hepatitis-A", date: "Aug 10, 2025", location: "Secure Hospital" },
        { action: "Due Tdap Booster", date: "Jun 10, 2025", location: "Annapurna Hospital" },
        { action: "Reminder Poliomyelitis Vaccine", date: "Sep 10, 2025", location: "Annapurna Hospital" },
        { action: "Updated Health Profile", date: "Oct 13, 2025", location: "App" }
    ],

    vaccinationRecords: [
        {
            id: 1,
            vaccine: "COVID-19",
            dose: "Booster #2",
            date: "2025-04-15",
            location: "KRS multispeciality hospital",
            provider: "Dr. Yogesh",
            lotNumber: "CC2345",
            status: "completed"
        },
        {
            id: 2,
            vaccine: "Influenza",
            dose: "Annual",
            date: "2025-05-20",
            location: "Ashraya Hospital",
            provider: "Dr. ShivKumar",
            lotNumber: "FLU2023",
            status: "completed"
        },
        {
            id: 3,
            vaccine: "Tdap (Tetanus, Diphtheria, Pertussis)",
            dose: "Booster",
            date: "2025-07-15",
            location: "Secure Hospital",
            provider: "Dr. Adarsh",
            lotNumber: "TD4567",
            status: "due"
        },
        {
            id: 4,
            vaccine: "Poliomyelitis",
            dose: "Vaccine",
            date: "2025-09-15",
            location: "Annapurna Hospital",
            provider: "Dr. Avinash",
            lotNumber: "PO1234",
            status: "completed"
        },
        {
            id: 5,
            vaccine: "Hepatitis A",
            dose: "Vaccine",
            date: "2025-11-15",
            location: "AHoly-Cross Hospital",
            provider: "Dr. HarshaVardhan",
            lotNumber: "HP5678",
            status: "scheduled"
        },
        {
            id: 6,
            vaccine: "HPV",
            dose: "Vaccine",
            date: "2025-11-15",
            location: "KRS multispeciality hospital",
            provider: "Dr. Sridhar",
            lotNumber: "HH3456",
            status: "completed"
        },
        {
            id: 7,
            vaccine: "Varicella",
            dose: "Vaccine",
            date: "2025-11-15",
            location: "Holy-Cross hospital",
            provider: "Dr. Leela",
            lotNumber: "VA34878",
            status: "completed"
        },
         {
            id: 8,
            vaccine: "DPT",
            dose: "Booster",
            date: "2025-11-15",
            location: "Mallegowda hospital",
            provider: "Dr. Prathima",
            lotNumber: "DP9876",
            status: "due"
        }
    ],

    hospitals: [
        {
            id: 1,
            name: "KRS Multispeciality Hospital",
            type: "Hospital",
            address: "Basavanahalli road , Chikkamagaluru-577101",
            phone: "081976453572",
            rating: 4.9,
            distance: "1km",
            specialties: ["General Medicine", "Pediatrics", "Travel Vaccines"],
            hours: "Mon-Fri: 7AM-7PM | Sat-Sun: 8AM-5PM",
            appointments: "Same day available",
            features: ["Drive-through", "Walk-ins", "Insurance accepted"],
            vaccines: ["COVID-19", "Flu", "Tdap", "Hepatitis", "Travel vaccines"]
        },
        {
            id: 2,
            name: "Ashraya Hospital",
            type: "Clinic",
            address: "Naidu Street , Chikkamagaluru-577101",
            phone: "07891011801",
            rating: 4.6,
            distance: "1.2km",
            specialties: ["Immunizations", "Occupational Health", "Family Care"],
            hours: "Mon-Sat: 8AM-6PM | Sun: Closed",
            appointments: "Appointments required",
            features: ["Online booking", "Telehealth", "Bilingual staff"],
            vaccines: ["COVID-19", "Flu", "MMR", "Varicella", "HPV"]
        },
        {
            id: 3,
            name: "Annapurna Hospital",
            type: "Hospital",
            address: "Rameshwara Nagara , OPP to Old Post Office , Chikkamagaluru-577101",
            phone: "08262230426",
            rating: 4.8,
            distance: "1.6km",
            specialties: ["General Medicine", "Pediatrics", "Travel Vaccines"],
            hours: "Mon-Fri: 7AM-7PM | Sat-Sun: 8AM-5PM",
            appointments: "Same day available",
            features: ["Drive-through", "Walk-ins", "Insurance accepted"],
            vaccines: ["COVID-19", "Flu", "Tdap", "Hepatitis", "Travel vaccines"]
        },
        {
            id: 4,
            name: "Secure Hospital",
            type: "Hospital",
            address: "Joldal Healthcare complex , RG road , Chikkamagaluru-577101",
            phone: "08884044776",
            rating: 4.0,
            distance: "1km",
            specialties: ["General Medicine", "Pediatrics", "Travel Vaccines"],
            hours: "Mon-Fri: 7AM-7PM | Sat-Sun: 8AM-5PM",
            appointments: "Same day available",
            features: ["Drive-through", "Walk-ins", "Insurance accepted"],
            vaccines: ["COVID-19", "Flu", "Tdap", "Hepatitis", "Travel vaccines"]
        },
        {
            id: 5,
            name: "Holy-Cross Hospital",
            type: "Hospital",
            address: "Housing Board , Chikkamagaluru-577101",
            phone: "08884044786",
            rating: 4.0,
            distance: "1km",
            specialties: ["General Medicine", "Pediatrics", "Travel Vaccines"],
            hours: "Mon-Fri: 7AM-7PM | Sat-Sun: 8AM-5PM",
            appointments: "Same day available",
            features: ["Drive-through", "Walk-ins", "Insurance accepted"],
            vaccines: ["COVID-19", "Flu", "Tdap", "Hepatitis", "Travel vaccines"]
        },
        {
            id: 6,
            name: "Mallegowda District Hospital",
            type: "Hospital",
            address: "Vijaya Nagara , Chikkamagaluru-577101",
            phone: "08884044796",
            rating: 4.0,
            distance: "1km",
            specialties: ["General Medicine", "Pediatrics", "Travel Vaccines"],
            hours: "Mon-Fri: 7AM-7PM | Sat-Sun: 8AM-5PM",
            appointments: "Same day available",
            features: ["Drive-through", "Walk-ins", "Insurance accepted"],
            vaccines: ["COVID-19", "Flu", "Tdap", "Hepatitis", "Travel vaccines"]
        },
        {
            id: 7,
            name: "City General Hospital",
            type: "Hospital",
            address: "MG Road, Near Bus Stand, Chikkamagaluru-577101",
            phone: "08262234567",
            rating: 4.3,
            distance: "0.8km",
            specialties: ["General Medicine", "Emergency Care", "Immunizations"],
            hours: "24/7",
            appointments: "Emergency services available",
            features: ["Emergency room", "Ambulance service", "Pharmacy"],
            vaccines: ["COVID-19", "Flu", "Tdap", "MMR", "Varicella", "DPT"]
        },
        {
            id: 8,
            name: "Metro Health Center",
            type: "Clinic",
            address: "Ring Road, Opposite Police Station, Chikkamagaluru-577101",
            phone: "08197234567",
            rating: 4.5,
            distance: "1.3km",
            specialties: ["Family Medicine", "Preventive Care", "Vaccinations"],
            hours: "Mon-Sat: 9AM-8PM | Sun: 10AM-4PM",
            appointments: "Online booking preferred",
            features: ["Online booking", "Telemedicine", "Home visits"],
            vaccines: ["COVID-19", "Flu", "Hepatitis A", "HPV", "Pneumococcal"]
        },
        {
            id: 9,
            name: "Rural Medical Center",
            type: "Clinic",
            address: "Bharath Nagar, Chikkamagaluru-577101",
            phone: "08884234567",
            rating: 4.1,
            distance: "2.1km",
            specialties: ["Rural Healthcare", "Community Health", "Basic Immunizations"],
            hours: "Mon-Fri: 8AM-6PM | Sat: 9AM-2PM | Sun: Closed",
            appointments: "Walk-ins welcome",
            features: ["Affordable care", "Community outreach", "Mobile clinic"],
            vaccines: ["COVID-19", "Flu", "Tdap", "Polio", "Hepatitis B"]
        },
        {
            id: 10,
            name: "Wellness Medical Clinic",
            type: "Clinic",
            address: "Siddhartha Nagar, Near Temple, Chikkamagaluru-577101",
            phone: "08262345678",
            rating: 4.4,
            distance: "1.7km",
            specialties: ["Wellness Care", "Preventive Medicine", "Travel Health"],
            hours: "Mon-Sat: 8AM-7PM | Sun: 9AM-1PM",
            appointments: "Appointment recommended",
            features: ["Wellness programs", "Health screenings", "Travel consultations"],
            vaccines: ["COVID-19", "Flu", "Typhoid", "Japanese Encephalitis", "Rabies"]
        }
    ],

    vaccines: [
        {
            id: "covid-19",
            name: "COVID-19 Vaccine/Booster",
            description: "Protection against COVID-19 variants",
            price: "Free with insurance",
            duration: "15 minutes",
            requirements: ["ID", "Insurance card"]
        },
        {
            id: "flu",
            name: "Influenza (Flu) Shot",
            description: "Annual flu protection",
            price: "₹800",
            duration: "10 minutes",
            requirements: ["Age 6 months+"]
        },
        {
            id: "tdap",
            name: "Tdap (Tetanus, Diphtheria, Pertussis)",
            description: "Protection against tetanus, diphtheria, and whooping cough",
            price: "₹600",
            duration: "15 minutes",
            requirements: ["At the age of 10 years and older and recomended even for infants"]
        },
        {
            id: "hepatitis-a",
            name: "Hepatitis A",
            description: "Protection against Hepatitiis A virus",
            price: "₹700",
            duration: "15 minutes",
            requirements: ["A the age of 1 year and older"]
        },
        {
            id: "polio",
            name: "Poliomyelitis",
            description: "Protection against Poliovirus",
            price: "₹1000",
            duration: "15 minutes",
            requirements: ["At the time of birth,6 weeks, 4 months, 6 months, 4-6 years"]
        },
        {
            id: "hpv",
            name: "HPV",
            description: "Protection against Cervical Cancers",
            price: "₹1600",
            duration: "15 minutes",
            requirements: ["Every 3 months,3 doses"]
        },
        {
            id: "varicella",
            name: "Varicella",
            description: "Protection against Chickenpox",
            price: "₹1200",
            duration: "15 minutes",
            requirements: ["Recomened for children,adolescents and adults who have never had chickenpox or the vaccine"]
        },
        {
            id: "dpt",
            name: "DPT Booster",
            description: "Protection against three deadly diseases:Diphtheria,Pertussis and Tetanus",
            price: "₹1200",
            duration: "15 minutes",
            requirements: ["Recomened for children of age 4-6 years"]
        },
        {
            id: "mmr",
            name: "MMR (Measles, Mumps, Rubella)",
            description: "Protection against measles, mumps, and rubella",
            price: "₹900",
            duration: "15 minutes",
            requirements: ["Recommended for children at 12-15 months and 4-6 years"]
        },
        {
            id: "rotavirus",
            name: "Rotavirus Vaccine",
            description: "Protection against rotavirus infection causing severe diarrhea",
            price: "₹1100",
            duration: "10 minutes",
            requirements: ["Given in 2-3 doses starting at 2 months"]
        },
        {
            id: "pneumococcal",
            name: "Pneumococcal Vaccine",
            description: "Protection against pneumococcal diseases like pneumonia",
            price: "₹1300",
            duration: "15 minutes",
            requirements: ["Recommended for infants and high-risk adults"]
        },
        {
            id: "meningococcal",
            name: "Meningococcal Vaccine",
            description: "Protection against meningococcal meningitis",
            price: "₹1400",
            duration: "15 minutes",
            requirements: ["Recommended for adolescents and at-risk groups"]
        },
        {
            id: "hepatitis-b",
            name: "Hepatitis B Vaccine",
            description: "Protection against Hepatitis B virus infection",
            price: "₹750",
            duration: "15 minutes",
            requirements: ["3-dose series, first dose at birth"]
        },
        {
            id: "rabies",
            name: "Rabies Vaccine",
            description: "Protection against rabies virus",
            price: "₹1800",
            duration: "15 minutes",
            requirements: ["Pre-exposure: 3 doses; Post-exposure: 5 doses"]
        },
        {
            id: "typhoid",
            name: "Typhoid Vaccine",
            description: "Protection against typhoid fever",
            price: "₹950",
            duration: "15 minutes",
            requirements: ["Oral or injectable, booster every 3 years"]
        },
        {
            id: "japanese-encephalitis",
            name: "Japanese Encephalitis Vaccine",
            description: "Protection against Japanese encephalitis virus",
            price: "₹2200",
            duration: "15 minutes",
            requirements: ["2-dose series, recommended for travelers to endemic areas"]
        },
        {
            id: "shingles",
            name: "Shingles (Herpes Zoster) Vaccine",
            description: "Protection against shingles and post-herpetic neuralgia",
            price: "₹3200",
            duration: "15 minutes",
            requirements: ["Recommended for adults 50+ years"]
        }
    ],

    timeSlots: [
        "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
        "11:00 AM", "11:30 AM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
        "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"
    ],

    upcomingAppointments: [
       
        {
            id: 1,
            vaccine: "Poliomyelitis",
            provider: "KRS Multispeciality Hospital",
            date: "Oct 20, 2025",
            time: "10:30 AM",
            status: "confirmed"
        }
    ],

    activeAlerts: [
        {
            id: 1,
            type: "upcoming",
            priority: "high",
            title: "HPV Vaccine Reminder",
            message: "Stay protected against Cervical and cancers.",
            date: "Dec 15, 2025",
            action: "Schedule Now"
        },
        {
            id: 3,
            type: "due",
            priority: "medium",
            title: "TDAP Booster Due",
            message: "Stay protected with your Tdap booster.",
            date: "Jun 20, 2025",
            action: "Learn More"
        }
    ]
};

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function getCurrentDate() {
    const now = new Date();
    return now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getDirections(address) {
    const encodedAddress = encodeURIComponent(address);
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
    window.open(url, '_blank');
}

// DOM manipulation functions
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
}

function showContent(contentId) {
    // Hide all content sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected content
    document.getElementById(contentId).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Select nav buttons that match the current section using attribute selector
    document.querySelectorAll(`[data-section="${contentId.replace('Content', '')}"]`).forEach(btn =>  {
        btn.classList.add('active');
    });
    
    appState.currentSection = contentId.replace('Content', '');
}

function showTab(tabId) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabId).classList.add('active');
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Select the tab button that matches the current tab using attribute selector
    const tabBtn = document.querySelector(`[data-tab="${tabId.replace('Tab', '')}"]`);
    if (tabBtn) tabBtn.classList.add('active');
    appState.currentTab = tabId.replace('Tab', '');
}

// Login functionality
function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const credentialInput = document.getElementById('credential');
    const credentialLabel = document.querySelector('label[for="credential"]');
    
    // Handle login method toggle
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const method = btn.dataset.method;
            appState.loginMethod = method;
            
            if (method === 'email') {
                credentialInput.type = 'email';
                credentialInput.placeholder = 'your@gmail.com';
                credentialLabel.textContent = 'Email Address';
            } else {
                credentialInput.type = 'tel';
                credentialInput.placeholder = '+91 0000000000';
                credentialLabel.textContent = 'Phone Number';
            }
        });
    });
    
    // Handle form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
    });
    
    // Handle social login
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', handleLogin);
    });
}

function handleLogin() {
    appState.isLoggedIn = true;
    showSection('mainApp');
    initializeApp();
}

function handleLogout() {
    appState.isLoggedIn = false;
    appState.currentSection = 'dashboard';
    showSection('loginSection');
}

// App initialization
function initializeApp() {
    // Set current date
    document.getElementById('currentDate').textContent = getCurrentDate();

    // Load initial content
    renderDashboardContent();
    renderRecords();
    renderHospitals();
    renderAlerts();
    renderReports();
    renderAppointmentBooking();

    // Initialize charts
    initializeCharts();

    // Set up navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            showContent(section + 'Content');
        });
    });

    // Set up tab navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            showTab(tab + 'Tab');
        });
    });

    // Set up logout
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Header "Book Appointment" button
    const bookBtn = document.getElementById('bookAppointmentBtn');
    if (bookBtn) {
        bookBtn.addEventListener('click', () => {
            showContent('appointmentsContent');
        });
    }
}

// Dashboard rendering
function renderDashboardContent() {
    renderUpcomingVaccinations();
    renderRecentActivity();
}

function renderUpcomingVaccinations() {
    const container = document.getElementById('upcomingVaccinations');
    if (!container) return;
    
    container.innerHTML = mockData.upcomingVaccinations.map(vaccine => `
        <div class="record-item">
            <div class="record-header">
                <div class="status-indicator ${vaccine.priority}"></div>
                <div>
                    <h3>${vaccine.name}</h3>
                    <p>${vaccine.date}</p>
                </div>
                <div class="record-actions">
                    <span class="badge badge-${vaccine.status === 'scheduled' ? 'success' : vaccine.status === 'reminder' ? 'warning' : 'outline'}">${vaccine.status}</span>
                    <button class="btn-outline">${vaccine.status === 'scheduled' ? 'Reschedule' : 'Schedule'}</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderRecentActivity() {
    const container = document.getElementById('recentActivity');
    if (!container) return;
    
    container.innerHTML = mockData.recentActivity.map(activity => `
        <div class="activity-item">
            <div class="activity-dot"></div>
            <div class="activity-content">
                <h4>${activity.action}</h4>
                <p>${activity.date} • ${activity.location}</p>
            </div>
        </div>
    `).join('');
}

// Records rendering
function renderRecords() {
    const container = document.getElementById('vaccinationRecordsList');
    if (!container) return;

    container.innerHTML = mockData.vaccinationRecords.map(record => `
        <div class="record-item">
            <div class="record-header">
                <i class="fas fa-check-circle"></i>
                <h3>${record.vaccine}</h3>
                <span class="badge badge-success">${record.dose}</span>
            </div>
            <div class="record-details">
                <div class="record-detail">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(record.date)}</span>
                </div>
                <div class="record-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${record.location}</span>
                </div>
                <div class="record-detail">
                    <i class="fas fa-user-md"></i>
                    <span>${record.provider}</span>
                </div>
                <div class="record-detail">
                    <i class="fas fa-shield-alt"></i>
                    <span>Lot: ${record.lotNumber}</span>
                </div>
            </div>
            <div class="record-actions">
                <button class="btn-outline certificate-btn" data-record-id="${record.id}">
                    <i class="fas fa-file-text"></i>
                    Certificate
                </button>
                <button class="btn-outline">
                    <i class="fas fa-qrcode"></i>
                    QR Code
                </button>
            </div>
        </div>
    `).join('');

    // Add event listeners for certificate buttons
    document.querySelectorAll('.certificate-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const recordId = parseInt(e.target.closest('.certificate-btn').dataset.recordId);
            const record = mockData.vaccinationRecords.find(r => r.id === recordId);
            if (record && record.status === 'completed') {
                generateCertificate(record);
            }
        });
    });

    // Add event listeners for QR code buttons
    document.querySelectorAll('.record-actions .btn-outline').forEach(btn => {
        if (btn.innerHTML.includes('QR Code')) {
            btn.addEventListener('click', (e) => {
                const recordId = parseInt(e.target.closest('.record-item').querySelector('.certificate-btn').dataset.recordId);
                const record = mockData.vaccinationRecords.find(r => r.id === recordId);
                if (record && record.status === 'completed') {
                    showQRModal(record);
                }
            });
        }
    });
}

// Certificate generation
function generateCertificate(record) {
    // Create certificate HTML
    const certificateHTML = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Vaccination Certificate</title>
            <style>
                body {
                    font-family: 'Arial', sans-serif;
                    margin: 0;
                    padding: 20px;
                    background-color: #f8f9fa;
                }
                .certificate {
                    max-width: 800px;
                    margin: 0 auto;
                    background: white;
                    border: 2px solid #2563eb;
                    border-radius: 10px;
                    padding: 40px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                .certificate-header {
                    text-align: center;
                    border-bottom: 2px solid #e5e7eb;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                }
                .certificate-title {
                    font-size: 28px;
                    font-weight: bold;
                    color: #2563eb;
                    margin: 0;
                }
                .certificate-subtitle {
                    font-size: 16px;
                    color: #6b7280;
                    margin: 5px 0 0 0;
                }
                .certificate-body {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 30px;
                    margin-bottom: 30px;
                }
                .certificate-section {
                    background: #f9fafb;
                    padding: 20px;
                    border-radius: 8px;
                    border: 1px solid #e5e7eb;
                }
                .certificate-section h3 {
                    margin: 0 0 15px 0;
                    color: #374151;
                    font-size: 18px;
                }
                .certificate-detail {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 10px;
                }
                .certificate-detail strong {
                    color: #374151;
                }
                .certificate-detail span {
                    color: #6b7280;
                }
                .certificate-footer {
                    text-align: center;
                    border-top: 2px solid #e5e7eb;
                    padding-top: 20px;
                    margin-top: 30px;
                }
                .certificate-signature {
                    margin-bottom: 20px;
                }
                .signature-line {
                    border-bottom: 1px solid #374151;
                    width: 200px;
                    margin: 0 auto 5px auto;
                }
                .certificate-date {
                    color: #6b7280;
                    font-size: 14px;
                }
                .certificate-id {
                    background: #eff6ff;
                    color: #2563eb;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-weight: bold;
                    display: inline-block;
                    margin-top: 10px;
                }
                @media print {
                    body { background: white; }
                    .certificate { box-shadow: none; border: 1px solid #000; }
                }
            </style>
        </head>
        <body>
            <div class="certificate">
                <div class="certificate-header">
                    <h1 class="certificate-title">Vaccination Certificate</h1>
                    <p class="certificate-subtitle">Official Immunization Record</p>
                </div>
                
                <div class="certificate-body">
                    <div class="certificate-section">
                        <h3>Patient Information</h3>
                        <div class="certificate-detail">
                            <strong>Name:</strong>
                            <span>${appState.userData.name}</span>
                        </div>
                        <div class="certificate-detail">
                            <strong>Date of Birth:</strong>
                            <span>January 15, 1995</span>
                        </div>
                        <div class="certificate-detail">
                            <strong>Patient ID:</strong>
                            <span>IMM-${record.id.toString().padStart(6, '0')}</span>
                        </div>
                    </div>
                    
                    <div class="certificate-section">
                        <h3>Vaccination Details</h3>
                        <div class="certificate-detail">
                            <strong>Vaccine:</strong>
                            <span>${record.vaccine}</span>
                        </div>
                        <div class="certificate-detail">
                            <strong>Dose:</strong>
                            <span>${record.dose}</span>
                        </div>
                        <div class="certificate-detail">
                            <strong>Date Administered:</strong>
                            <span>${formatDate(record.date)}</span>
                        </div>
                        <div class="certificate-detail">
                            <strong>Lot Number:</strong>
                            <span>${record.lotNumber}</span>
                        </div>
                    </div>
                    
                    <div class="certificate-section">
                        <h3>Healthcare Provider</h3>
                        <div class="certificate-detail">
                            <strong>Provider:</strong>
                            <span>${record.provider}</span>
                        </div>
                        <div class="certificate-detail">
                            <strong>Location:</strong>
                            <span>${record.location}</span>
                        </div>
                    </div>
                    
                    <div class="certificate-section">
                        <h3>Certificate Information</h3>
                        <div class="certificate-detail">
                            <strong>Issue Date:</strong>
                            <span>${getCurrentDate()}</span>
                        </div>
                        <div class="certificate-detail">
                            <strong>Certificate ID:</strong>
                            <span>CERT-${Date.now()}</span>
                        </div>
                        <div class="certificate-id">
                            Status: COMPLETED
                        </div>
                    </div>
                </div>
                
                <div class="certificate-footer">
                    <div class="certificate-signature">
                        <div class="signature-line"></div>
                        <p>Authorized Healthcare Provider Signature</p>
                    </div>
                    <p class="certificate-date">This certificate is valid and authentic as of the issue date above.</p>
                </div>
            </div>
        </body>
        </html>
    `;

    // Open certificate in new window for printing
    const certificateWindow = window.open('', '_blank', 'width=900,height=700');
    certificateWindow.document.write(certificateHTML);
    certificateWindow.document.close();
    
    // Wait for content to load then print
    certificateWindow.onload = function() {
        certificateWindow.print();
    };
}

// QR Code modal
function showQRModal(record) {
    // Update modal content with record data
    document.getElementById('qrVaccine').textContent = record.vaccine;
    document.getElementById('qrDate').textContent = formatDate(record.date);
    document.getElementById('qrProvider').textContent = record.provider;

    // Generate QR code data
    const qrData = JSON.stringify({
        id: record.id,
        vaccine: record.vaccine,
        dose: record.dose,
        date: record.date,
        location: record.location,
        provider: record.provider,
        lotNumber: record.lotNumber,
        status: record.status
    });

    // Clear previous QR code
    const qrContainer = document.getElementById('qrCode');
    qrContainer.innerHTML = '';

    // Use qrcode library if available, otherwise show placeholder
    if (typeof QRCode !== 'undefined') {
        new QRCode(qrContainer, {
            text: qrData,
            width: 128,
            height: 128
        });
    } else {
        // Fallback: show text representation
        qrContainer.innerHTML = `
            <div style="width: 128px; height: 128px; border: 2px solid #2563eb; display: flex; align-items: center; justify-content: center; background: #f8f9fa;">
                <span style="font-size: 12px; text-align: center;">QR Code<br/>Placeholder</span>
            </div>
        `;
    }

    // Show modal
    document.getElementById('qrModal').style.display = 'flex';

    // Add event listeners for modal buttons
    document.querySelector('.modal-close').onclick = closeQRModal;
    document.getElementById('downloadQrBtn').onclick = downloadQR;
    document.getElementById('printQrBtn').onclick = () => generateCertificate(record);

    // Close modal when clicking outside
    document.getElementById('qrModal').onclick = function(e) {
        if (e.target === this) {
            closeQRModal();
        }
    };
}

function closeQRModal() {
    const modal = document.getElementById('qrModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function downloadQR() {
    const canvas = document.querySelector('#qrCode canvas');
    if (canvas) {
        const link = document.createElement('a');
        link.download = 'vaccination-qr.png';
        link.href = canvas.toDataURL();
        link.click();
    } else {
        alert('QR Code download not available. Please ensure QRCode library is loaded.');
    }
}

function shareQR() {
    if (navigator.share) {
        navigator.share({
            title: 'Vaccination Record',
            text: 'My vaccination QR code',
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        const qrData = document.querySelector('#qrCode canvas')?.toDataURL() || 'QR Code data';
        navigator.clipboard.writeText(qrData).then(() => {
            alert('QR Code data copied to clipboard');
        });
    }
}

// Hospitals rendering
function renderHospitals() {
    const container = document.getElementById('hospitalsList');
    if (!container) return;
    
    container.innerHTML = mockData.hospitals.map(hospital => `
        <div class="hospital-item">
            <div class="hospital-content">
                <div class="hospital-image">
                    <i class="fas fa-hospital"></i>
                </div>
                <div class="hospital-info">
                    <div class="hospital-header">
                        <div>
                            <div class="hospital-title">
                                <h3>${hospital.name}</h3>
                                <span class="badge badge-outline">${hospital.type}</span>
                            </div>
                            <div class="hospital-meta">
                                <span class="hospital-rating">
                                    <i class="fas fa-star" style="color: #fbbf24;"></i>
                                    ${hospital.rating}
                                </span>
                                <span>${hospital.distance}</span>
                            </div>
                        </div>
                        <div class="hospital-actions">
                            <button class="btn-outline" onclick="getDirections('${hospital.address}')">
                                <i class="fas fa-directions"></i>
                                Directions
                            </button>
                            <button class="btn-primary">
                                <i class="fas fa-calendar"></i>
                                Enroll
                            </button>
                        </div>
                    </div>
                    
                    <div class="hospital-details">
                        <div class="hospital-detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${hospital.address}</span>
                        </div>
                        <div class="hospital-detail">
                            <i class="fas fa-phone"></i>
                            <span>${hospital.phone}</span>
                        </div>
                        <div class="hospital-detail">
                            <i class="fas fa-clock"></i>
                            <span>${hospital.hours}</span>
                        </div>
                        <div class="hospital-detail">
                            <i class="fas fa-calendar-check"></i>
                            <span>${hospital.appointments}</span>
                        </div>
                    </div>

                    <div class="hospital-features">
                        <h4>Features:</h4>
                        <div class="feature-tags">
                            ${hospital.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                        </div>
                    </div>

                    <div class="hospital-features">
                        <h4>Available Vaccines:</h4>
                        <div class="feature-tags">
                            ${hospital.vaccines.slice(0, 3).map(vaccine => `<span class="feature-tag">${vaccine}</span>`).join('')}
                            ${hospital.vaccines.length > 3 ? `<span class="feature-tag">+${hospital.vaccines.length - 3} more</span>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Alerts rendering
function renderAlerts() {
    const container = document.getElementById('activeAlerts');
    if (!container) return;
    
    container.innerHTML = mockData.activeAlerts.map(alert => `
        <div class="alert-item ${alert.priority}">
            <div class="alert-content">
                <div class="alert-main">
                    <div class="alert-icon ${alert.priority}">
                        <i class="fas fa-${alert.type === 'upcoming' ? 'shield-alt' : 'bell'}"></i>
                    </div>
                    <div class="alert-text">
                        <h3>${alert.title}
                            <span class="badge badge-${alert.priority === 'high' ? 'danger' : alert.priority === 'medium' ? 'warning' : 'outline'}">${alert.priority} priority</span>
                        </h3>
                        <p>${alert.message}</p>
                        <div class="alert-meta">
                            <span>
                                <i class="fas fa-calendar"></i>
                                ${alert.date}
                            </span>
                            <span>
                                <i class="fas fa-clock"></i>
                                2 hours ago
                            </span>
                        </div>
                    </div>
                </div>
                <button class="btn-${alert.priority === 'high' ? 'primary' : 'outline'}">
                    ${alert.action}
                </button>
            </div>
        </div>
    `).join('');
}

// Reports rendering
function renderReports() {
    const container = document.getElementById('reportPreview');
    if (!container) return;
    
    container.innerHTML = `
        <div class="report-header">
            <h2>Vaccination Summary Report</h2>
            <p>Generated on ${getCurrentDate()}</p>
            <span class="badge badge-outline">Patient: ${appState.userData.name}</span>
        </div>
        
        <div class="report-summary">
            <div class="summary-item success">
                <div class="summary-number success">85%</div>
                <div class="summary-label">Up to Date</div>
            </div>
            <div class="summary-item info">
                <div class="summary-number info">24</div>
                <div class="summary-label">Total Vaccines</div>
            </div>
            <div class="summary-item warning">
                <div class="summary-number warning">3</div>
                <div class="summary-label">Due Soon</div>
            </div>
            <div class="summary-item purple">
                <div class="summary-number purple">A+</div>
                <div class="summary-label">Health Score</div>
            </div>
        </div>
        
        <div class="recent-vaccinations">
            <h3>Recent Vaccinations</h3>
            <div class="vaccination-list">
                <div class="vaccination-item">
                    <span>COVID-19 Booster</span>
                    <span>Apr 15, 2025</span>
                </div>
                <div class="vaccination-item">
                    <span>Flu Shot</span>
                    <span>May 20, 2025</span>
                </div>
            </div>
        </div>
        
        <div class="report-actions">
            <button class="btn-outline">
                <i class="fas fa-print"></i>
                Print
            </button>
            <button class="btn-outline">
                <i class="fas fa-share"></i>
                Share
            </button>
            <button class="btn-outline">
                <i class="fas fa-download"></i>
                Download
            </button>
        </div>
    `;
}

// Appointment booking
function renderAppointmentBooking() {
    renderAppointmentStep();
    renderUpcomingAppointmentsList();
}

function renderAppointmentStep() {
    const container = document.getElementById('appointmentSteps');
    if (!container) return;
    
    switch (appState.appointmentStep) {
        case 1:
            renderVaccineSelection(container);
            break;
        case 2:
            renderProviderSelection(container);
            break;
        case 3:
            renderDateTimeSelection(container);
            break;
        case 4:
            renderAppointmentConfirmation(container);
            break;
    }
    
    updateStepIndicators();
}

function renderVaccineSelection(container) {
    container.innerHTML = `
        <h2>Select Vaccine Type</h2>
        <div class="vaccine-grid">
            ${mockData.vaccines.map(vaccine => `
                <div class="vaccine-item ${appState.selectedVaccine === vaccine.id ? 'selected' : ''}" 
                     onclick="selectVaccine('${vaccine.id}')">
                    <div class="vaccine-header">
                        <div class="vaccine-info">
                            <div class="vaccine-icon">
                                <i class="fas fa-shield-alt"></i>
                            </div>
                            <h3>${vaccine.name}</h3>
                            <p>${vaccine.description}</p>
                            <div class="vaccine-meta">
                                <span>Price: ${vaccine.price}</span>
                                <span>Duration: ${vaccine.duration}</span>
                            </div>
                            <div class="vaccine-requirements">
                                <i class="fas fa-info-circle"></i>
                                <span>Requirements: ${vaccine.requirements.join(", ")}</span>
                            </div>
                        </div>
                        ${appState.selectedVaccine === vaccine.id ? '<i class="fas fa-check-circle"></i>' : ''}
                    </div>
                </div>
            `).join('')}
        </div>
        ${renderStepNavigation(1)}
    `;
}

function renderProviderSelection(container) {
    container.innerHTML = `
        <h2>Choose Healthcare Provider</h2>
        <div class="provider-grid">
            ${mockData.hospitals.map(provider => `
                <div class="provider-item ${appState.selectedProvider === provider.id.toString() ? 'selected' : ''}" 
                     onclick="selectProvider('${provider.id}')">
                    <div class="provider-header">
                        <div>
                            <div class="provider-title">
                                <h3>${provider.name}</h3>
                                <span class="badge badge-outline">${provider.type}</span>
                            </div>
                            <div class="provider-rating">
                                <i class="fas fa-star" style="color: #fbbf24;"></i>
                                <span>${provider.rating}</span>
                            </div>
                        </div>
                        ${appState.selectedProvider === provider.id.toString() ? '<i class="fas fa-check-circle"></i>' : ''}
                    </div>
                    
                    <div class="provider-details">
                        <div class="provider-detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${provider.address}</span>
                        </div>
                        <div class="provider-detail">
                            <i class="fas fa-phone"></i>
                            <span>${provider.phone}</span>
                        </div>
                        <div class="provider-detail">
                            <i class="fas fa-directions"></i>
                            <span>${provider.distance}</span>
                        </div>
                        <div class="provider-detail">
                            <i class="fas fa-clock"></i>
                            <span>Next: Today</span>
                        </div>
                    </div>

                    <div class="hospital-features">
                        <h4>Features:</h4>
                        <div class="feature-tags">
                            ${provider.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        ${renderStepNavigation(2)}
    `;
}

function renderDateTimeSelection(container) {
    container.innerHTML = `
        <h2>Select Date & Time</h2>
        <div class="datetime-grid">
            <div class="calendar-container">
                <h3>Choose Date</h3>
                <p>Select an available date for your appointment</p>
                <div id="simpleCalendar"></div>
            </div>
            
            <div class="time-slots">
                <h3>Available Times</h3>
                <p>${appState.selectedDate ? new Date(appState.selectedDate).toDateString() : "Select a date first"}</p>
                <div class="time-grid">
                    ${appState.selectedDate ? mockData.timeSlots.map(time => `
                        <button class="time-slot ${appState.selectedTime === time ? 'selected' : ''}" 
                                onclick="selectTime('${time}')">${time}</button>
                    `).join('') : '<p style="grid-column: 1 / -1; text-align: center; color: #6b7280;">Please select a date to see available times</p>'}
                </div>
            </div>
        </div>
        
        <div class="personal-info">
            <h3>Personal Information</h3>
            <div class="form-grid">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" value="Maanya" />
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" value="Iyer" />
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" value="${appState.userData.email}" />
                </div>
                <div class="form-group">
                    <label>Phone Number</label>
                    <input type="tel" value="${appState.userData.phone}" />
                </div>
                <div class="form-group full-width">
                    <label>Insurance Information</label>
                    <input type="text" placeholder="Insurance provider and ID" />
                </div>
                <div class="form-group full-width">
                    <label>Additional Notes (Optional)</label>
                    <textarea placeholder="Any allergies, concerns, or special requests..." value=Allergic to peanuts></textarea>
                </div>
                <div class="checkbox-group">
                    <input type="checkbox" id="terms" />
                    <label for="terms">I agree to the terms and conditions and privacy policy</label>
                </div>
            </div>
        </div>
        ${renderStepNavigation(3)}
    `;
    
    renderSimpleCalendar();
}

function renderAppointmentConfirmation(container) {
    const selectedVaccine = mockData.vaccines.find(v => v.id === appState.selectedVaccine);
    const selectedProvider = mockData.hospitals.find(p => p.id.toString() === appState.selectedProvider);
    
    container.innerHTML = `
        <div class="confirmation">
            <div class="confirmation-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2>Appointment Confirmed!</h2>
            <p>Your vaccination appointment has been successfully booked.</p>
            
            <div class="appointment-details">
                <h3>Appointment Details</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Vaccine</strong>
                        <span>${selectedVaccine ? selectedVaccine.name : 'COVID-19 Booster'}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Provider</strong>
                        <span>${selectedProvider ? selectedProvider.name : 'KRS Multispeciality Hospital'}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Date & Time</strong>
                        <span>${appState.selectedDate ? new Date(appState.selectedDate).toDateString() : 'Apr 15, 2025'} at ${appState.selectedTime || '2:00 PM'}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Confirmation #</strong>
                        <span>IMM-2024-001234</span>
                    </div>
                </div>
                
                <div class="what-to-bring">
                    <h4>What to bring:</h4>
                    <ul>
                        <li>• Valid photo ID</li>
                        <li>• Insurance card</li>
                        <li>• Vaccination record card (if you have one)</li>
                        <li>• List of current medications</li>
                    </ul>
                </div>
                
                <div class="report-actions">
                    <button class="btn-primary">
                        <i class="fas fa-calendar"></i>
                        Add to Calendar
                    </button>
                    <button class="btn-outline">
                        <i class="fas fa-directions"></i>
                        Get Directions
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderStepNavigation(step) {
    const isLastStep = step === 3;
    const canContinue = (step === 1 && appState.selectedVaccine) ||
                       (step === 2 && appState.selectedProvider) ||
                       (step === 3 && appState.selectedDate && appState.selectedTime);
    
    return `
        <div class="step-navigation">
            <button class="btn-outline" onclick="previousStep()" ${step === 1 ? 'disabled' : ''}>
                Previous
            </button>
            <button class="btn-primary" onclick="${isLastStep ? 'confirmAppointment' : 'nextStep'}()" ${!canContinue ? 'disabled' : ''}>
                ${isLastStep ? 'Confirm Booking' : 'Continue'}
            </button>
        </div>
    `;
}

function renderUpcomingAppointmentsList() {
    const container = document.getElementById('upcomingAppointmentsList');
    if (!container) return;
    
    container.innerHTML = mockData.upcomingAppointments.map(appointment => `
        <div class="appointment-summary">
            <div class="appointment-header">
                <h4>${appointment.vaccine}</h4>
                <span class="badge badge-${appointment.status === 'confirmed' ? 'success' : 'outline'}">${appointment.status}</span>
            </div>
            <p>${appointment.provider}</p>
            <p><i class="fas fa-calendar"></i> ${appointment.date} at ${appointment.time}</p>
        </div>
    `).join('') + `
        <button class="btn-outline full-width">View All Appointments</button>
    `;
}

function renderSimpleCalendar() {
    const container = document.getElementById('simpleCalendar');
    if (!container) return;
    
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    // Simple calendar implementation
    let calendarHTML = '<div class="simple-calendar">';
    
    // Calendar header
    calendarHTML += `
        <div class="calendar-header">
            <h4>${today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h4>
        </div>
    `;
    
    // Days of week
    calendarHTML += '<div class="calendar-days-header">';
    ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(day => {
        calendarHTML += `<div class="day-header">${day}</div>`;
    });
    calendarHTML += '</div>';
    
    // Calendar days
    calendarHTML += '<div class="calendar-days">';
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div class="calendar-day empty"></div>';
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const isToday = date.toDateString() === today.toDateString();
        const isPast = date < today;
        const isWeekend = date.getDay() === 0; // Sunday
        const isSelected = appState.selectedDate && new Date(appState.selectedDate).toDateString() === date.toDateString();
        
        let classes = 'calendar-day';
        if (isToday) classes += ' today';
        if (isPast || isWeekend) classes += ' disabled';
        if (isSelected) classes += ' selected';
        
        calendarHTML += `<div class="${classes}" onclick="selectDate('${date.toISOString()}')">${day}</div>`;
    }
    
    calendarHTML += '</div></div>';
    
    container.innerHTML = calendarHTML;
    
    // Add calendar styles
    if (!document.getElementById('calendar-styles')) {
        const style = document.createElement('style');
        style.id = 'calendar-styles';
        style.textContent = `
            .simple-calendar {
                border: 1px solid #e5e7eb;
                border-radius: 0.5rem;
                overflow: hidden;
            }
            .calendar-header {
                background-color: #f9fafb;
                padding: 1rem;
                text-align: center;
                border-bottom: 1px solid #e5e7eb;
            }
            .calendar-header h4 {
                margin: 0;
                font-size: 1rem;
                font-weight: 600;
            }
            .calendar-days-header {
                display: grid;
                grid-template-columns: repeat(7, 1fr);
                background-color: #f3f4f6;
            }
            .day-header {
                padding: 0.5rem;
                text-align: center;
                font-size: 0.75rem;
                font-weight: 600;
                color: #6b7280;
            }
            .calendar-days {
                display: grid;
                grid-template-columns: repeat(7, 1fr);
            }
            .calendar-day {
                padding: 0.75rem;
                text-align: center;
                cursor: pointer;
                border: 1px solid transparent;
                transition: all 0.2s;
                min-height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .calendar-day:hover:not(.disabled) {
                background-color: #f3f4f6;
            }
            .calendar-day.today {
                background-color: #eff6ff;
                color: #2563eb;
                font-weight: 600;
            }
            .calendar-day.selected {
                background-color: #2563eb;
                color: white;
            }
            .calendar-day.disabled {
                color: #d1d5db;
                cursor: not-allowed;
            }
            .calendar-day.empty {
                cursor: default;
            }
        `;
        document.head.appendChild(style);
    }
}

// Appointment booking functions
function selectVaccine(vaccineId) {
    appState.selectedVaccine = vaccineId;
    renderAppointmentStep();
}

function selectProvider(providerId) {
    appState.selectedProvider = providerId.toString();
    renderAppointmentStep();
}

function selectDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    const isWeekend = date.getDay() === 0;
    
    if (date >= today && !isWeekend) {
        appState.selectedDate = dateString;
        appState.selectedTime = ''; // Reset time when date changes
        renderAppointmentStep();
    }
}

function selectTime(time) {
    appState.selectedTime = time;
    renderAppointmentStep();
}

function nextStep() {
    if (appState.appointmentStep < 4) {
        appState.appointmentStep++;
        renderAppointmentStep();
    }
}

function previousStep() {
    if (appState.appointmentStep > 1) {
        appState.appointmentStep--;
        renderAppointmentStep();
    }
}

function confirmAppointment() {
    // Add the new appointment to the data
    const selectedVaccine = mockData.vaccines.find(v => v.id === appState.selectedVaccine);
    const selectedProvider = mockData.hospitals.find(p => p.id.toString() === appState.selectedProvider);

    const newAppointment = {
        id: Date.now(), // Simple unique ID
        vaccine: selectedVaccine ? selectedVaccine.name : 'Unknown Vaccine',
        provider: selectedProvider ? selectedProvider.name : 'Unknown Provider',
        date: appState.selectedDate ? new Date(appState.selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Unknown Date',
        time: appState.selectedTime || 'Unknown Time',
        status: 'Upcoming'
    };

    mockData.upcomingAppointments.push(newAppointment);
    saveAppointmentsToStorage();

    // Reset selections for next booking
    appState.selectedVaccine = '';
    appState.selectedProvider = '';
    appState.selectedDate = null;
    appState.selectedTime = '';

    appState.appointmentStep = 4;
    renderAppointmentStep();
    renderUpcomingAppointmentsList(); // Update the list to show the new appointment
}

function updateStepIndicators() {
    document.getElementById('currentStep').textContent = appState.appointmentStep;
    
    const dots = document.querySelectorAll('.step-dot');
    dots.forEach((dot, index) => {
        if (index < appState.appointmentStep) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Charts initialization
function initializeCharts() {
    initializeVaccinationChart();
    initializeCoverageChart();
}

function initializeVaccinationChart() {
    const ctx = document.getElementById('vaccinationChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
            datasets: [
                {
                    label: 'Vaccines',
                    data: [2, 1, 0, 1, 0, 1],
                    backgroundColor: '#3b82f6',
                    borderRadius: 4
                },
                {
                    label: 'Boosters',
                    data: [0, 0, 1, 0, 0, 1],
                    backgroundColor: '#10b981',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 3
                }
            }
        }
    });
}

function initializeCoverageChart() {
    const ctx = document.getElementById('coverageChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Up to Date', 'Due Soon', 'Overdue'],
            datasets: [{
                data: [85, 10, 5],
                backgroundColor: ['#22c55e', '#f59e0b', '#ef4444'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Event listeners and initialization
document.addEventListener('DOMContentLoaded', () => {
    initializeLogin();
    
    // Category filter listeners
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
        }
    });
    
    // Mobile menu handling
    const mobileNavBtns = document.querySelectorAll('.mobile-nav .nav-btn');
    mobileNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            showContent(section + 'Content');
        });
    });
    
    console.log('Immune Me app initialized successfully');
});