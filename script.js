// Default Notes Data
const defaultNotes = [
    { title: "DBMS Unit 1", subject: "DBMS", unit: "Unit 1", file: "notes/dbms.pdf" },
    { title: "C Basics", subject: "C Programming", unit: "Unit 1", file: "notes/c_notes.pdf" },
    { title: "Java OOP", subject: "Java", unit: "Unit 2", file: "notes/java.pdf" },
    { title: "Maths Integration", subject: "Maths", unit: "Unit 3", file: "notes/maths.pdf" },
    { title: "Physics Waves", subject: "Physics", unit: "Unit 2", file: "notes/physics.pdf" },
    { title: "Computer Graphics Basics", subject: "Computer Graphics", unit: "Unit 1", file: "notes/cg.pdf" },
    { title: "DBMS Normalization", subject: "DBMS", unit: "Unit 2", file: "notes/dbms_norm.pdf" },
    { title: "C Arrays and Pointers", subject: "C Programming", unit: "Unit 2", file: "notes/c_arrays.pdf" },
    { title: "Java Exception Handling", subject: "Java", unit: "Unit 3", file: "notes/java_exception.pdf" },
    { title: "Maths Differentiation", subject: "Maths", unit: "Unit 2", file: "notes/maths_diff.pdf" },
    { title: "Physics Mechanics", subject: "Physics", unit: "Unit 1", file: "notes/physics_mech.pdf" },
    { title: "Computer Graphics Transformations", subject: "Computer Graphics", unit: "Unit 2", file: "notes/cg_transform.pdf" }
];

// Combined notes array (default + uploaded)
let notes = [];

// Subject Data
const subjects = [
    { name: "Maths", icon: "fas fa-calculator", count: 2 },
    { name: "C Programming", icon: "fas fa-code", count: 2 },
    { name: "DBMS", icon: "fas fa-database", count: 2 },
    { name: "Java", icon: "fas fa-coffee", count: 2 },
    { name: "Physics", icon: "fas fa-atom", count: 2 },
    { name: "Computer Graphics", icon: "fas fa-palette", count: 2 }
];

// DOM Elements
const darkModeToggle = document.getElementById('darkModeToggle');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const backToTop = document.getElementById('backToTop');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadNotesFromStorage();
    initializeDarkMode();
    initializeMobileMenu();
    initializeBackToTop();
    initializeSearch();
    initializeFilters();
    initializeForms();
    loadPageContent();
    setActiveNavLink();
});

// Load notes from localStorage and combine with default notes
function loadNotesFromStorage() {
    const uploadedNotes = JSON.parse(localStorage.getItem('uploadedNotes') || '[]');
    notes = [...defaultNotes, ...uploadedNotes];
    updateSubjectCounts();
}

// Save uploaded note to localStorage
function saveUploadedNote(note) {
    const uploadedNotes = JSON.parse(localStorage.getItem('uploadedNotes') || '[]');
    uploadedNotes.push(note);
    localStorage.setItem('uploadedNotes', JSON.stringify(uploadedNotes));
}

// Update subject counts dynamically
function updateSubjectCounts() {
    subjects.forEach(subject => {
        const count = notes.filter(note => note.subject === subject.name).length;
        subject.count = count;
    });
}

// Dark Mode
function initializeDarkMode() {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon(true);
    }

    darkModeToggle.addEventListener('click', function() {
        const isDarkMode = document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
        updateDarkModeIcon(isDarkMode);
    });
}

function updateDarkModeIcon(isDarkMode) {
    const icon = darkModeToggle.querySelector('i');
    icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
}

// Mobile Menu
function initializeMobileMenu() {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Back to Top Button
function initializeBackToTop() {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Search Functionality
function initializeSearch() {
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterNotes(searchTerm);
        });
    }
}

function filterNotes(searchTerm) {
    const noteCards = document.querySelectorAll('.note-card');
    noteCards.forEach(card => {
        const title = card.querySelector('.note-title').textContent.toLowerCase();
        const subject = card.querySelector('.note-subject').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || subject.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Filter Buttons
function initializeFilters() {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const subject = this.dataset.subject;
            filterNotesBySubject(subject);
        });
    });
}

function filterNotesBySubject(subject) {
    const noteCards = document.querySelectorAll('.note-card');
    let visibleCount = 0;
    
    noteCards.forEach(card => {
        const cardSubject = card.querySelector('.note-subject').textContent;
        
        if (subject === 'all' || cardSubject === subject) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Show/hide no results message
    const noResults = document.getElementById('noResults');
    if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
}

// Form Validation
function initializeForms() {
    // Upload Form
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', handleUploadSubmit);
        
        // File upload preview
        const fileInput = document.getElementById('fileUpload');
        const fileLabel = document.getElementById('fileLabel');
        
        if (fileInput && fileLabel) {
            fileInput.addEventListener('change', function() {
                const fileName = this.files[0]?.name || 'Choose PDF file or drag and drop';
                fileLabel.textContent = fileName;
            });
        }
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function handleUploadSubmit(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Get form values
    const studentName = document.getElementById('studentName').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const noteTitle = document.getElementById('noteTitle').value.trim();
    const unit = document.getElementById('unit').value.trim();
    const file = document.getElementById('fileUpload').files[0];
    
    let isValid = true;
    
    // Validation
    if (!studentName) {
        showError('nameError', 'Student name is required');
        isValid = false;
    }
    
    if (!email || !isValidEmail(email)) {
        showError('emailError', 'Valid email is required');
        isValid = false;
    }
    
    if (!subject) {
        showError('subjectError', 'Please select a subject');
        isValid = false;
    }
    
    if (!noteTitle) {
        showError('titleError', 'Note title is required');
        isValid = false;
    }
    
    if (!unit) {
        showError('unitError', 'Unit is required');
        isValid = false;
    }
    
    if (!file) {
        showError('fileError', 'Please select a PDF file');
        isValid = false;
    } else if (file.type !== 'application/pdf') {
        showError('fileError', 'Only PDF files are allowed');
        isValid = false;
    }
    
    if (isValid) {
        // Read file content using FileReader
        const reader = new FileReader();
        reader.onload = function(e) {
            // Create new note object with file content
            const newNote = {
                title: noteTitle,
                subject: subject,
                unit: unit,
                file: `notes/${file.name}`,
                fileContent: e.target.result, // Store base64 content
                uploadedBy: studentName,
                uploadDate: new Date().toISOString()
            };
            
            // Save to localStorage
            saveUploadedNote(newNote);
            
            // Add to notes array
            notes.push(newNote);
            
            // Update subject counts
            updateSubjectCounts();
            
            // Show success modal
            showModal();
            // Reset form
            e.target.reset();
            document.getElementById('fileLabel').textContent = 'Choose PDF file or drag and drop';
        };
        
        reader.onerror = function() {
            showError('fileError', 'Failed to read file. Please try again.');
        };
        
        reader.readAsDataURL(file);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Get form values
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Validation
    if (!name) {
        showError('contactNameError', 'Name is required');
        isValid = false;
    }
    
    if (!email || !isValidEmail(email)) {
        showError('contactEmailError', 'Valid email is required');
        isValid = false;
    }
    
    if (!message) {
        showError('messageError', 'Message is required');
        isValid = false;
    }
    
    if (isValid) {
        // Show success alert
        alert('Thank you for your message! We will get back to you soon.');
        // Reset form
        e.target.reset();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(element => {
        element.textContent = '';
    });
}

function showModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Load Page Content
function loadPageContent() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            loadFeaturedNotes();
            break;
        case 'subjects.html':
            loadSubjects();
            break;
        case 'notes.html':
            loadAllNotes();
            loadSubjectFromURL();
            break;
    }
}

// Load Featured Notes (Home Page)
function loadFeaturedNotes() {
    const featuredGrid = document.getElementById('featuredNotesGrid');
    if (!featuredGrid) return;
    
    // Show first 6 notes
    const featuredNotes = notes.slice(0, 6);
    featuredGrid.innerHTML = '';
    
    featuredNotes.forEach((note, index) => {
        const noteCard = createNoteCard(note, index);
        featuredGrid.appendChild(noteCard);
    });
}

// Load Subjects (Subjects Page)
function loadSubjects() {
    const subjectsGrid = document.getElementById('subjectsGrid');
    if (!subjectsGrid) return;
    
    subjectsGrid.innerHTML = '';
    
    subjects.forEach((subject, index) => {
        const subjectCard = createSubjectCard(subject, index);
        subjectsGrid.appendChild(subjectCard);
    });
}

function createSubjectCard(subject, index) {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="subject-icon">
            <i class="${subject.icon}"></i>
        </div>
        <h3 class="subject-name">${subject.name}</h3>
        <p class="subject-count">${subject.count} notes available</p>
    `;
    
    card.addEventListener('click', function() {
        window.location.href = `notes.html?subject=${encodeURIComponent(subject.name)}`;
    });
    
    return card;
}

// Load All Notes (Notes Page)
function loadAllNotes() {
    const notesGrid = document.getElementById('notesGrid');
    if (!notesGrid) return;
    
    notesGrid.innerHTML = '';
    
    notes.forEach((note, index) => {
        const noteCard = createNoteCard(note, index);
        notesGrid.appendChild(noteCard);
    });
}

function createNoteCard(note, index) {
    const card = document.createElement('div');
    card.className = 'note-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const downloadCount = getDownloadCount(note.title);
    const isUploaded = note.uploadedBy ? true : false;
    const uploadDate = isUploaded ? new Date(note.uploadDate).toLocaleDateString() : '';
    
    card.innerHTML = `
        <h3 class="note-title">${note.title}</h3>
        <span class="note-subject">${note.subject}</span>
        <p class="note-unit">${note.unit}</p>
        ${isUploaded ? `
            <div class="note-meta">
                <small class="note-uploaded-by">
                    <i class="fas fa-user"></i> ${note.uploadedBy}
                </small>
                <small class="note-upload-date">
                    <i class="fas fa-calendar"></i> ${uploadDate}
                </small>
            </div>
        ` : ''}
        <div class="note-actions">
            <button class="download-btn" onclick="downloadNote('${note.title}', '${note.file}')">
                <i class="fas fa-download"></i>
                Download
            </button>
            <span class="download-count">
                <i class="fas fa-eye"></i> ${downloadCount}
            </span>
        </div>
    `;
    
    return card;
}

// Download Function
function downloadNote(title, file) {
    // Increment download count
    incrementDownloadCount(title);
    
    // Find the note to check if it has fileContent (uploaded file)
    const note = notes.find(n => n.title === title);
    
    if (note && note.fileContent) {
        // Handle uploaded file (base64 content)
        try {
            // Convert base64 to blob
            const base64Data = note.fileContent.split(',')[1]; // Remove data URL prefix
            const byteCharacters = atob(base64Data);
            const byteNumbers = new Array(byteCharacters.length);
            
            for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            
            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: 'application/pdf' });
            
            // Create download link
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = title + '.pdf';
            link.style.display = 'none';
            
            // Trigger download
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Clean up URL
            setTimeout(() => URL.revokeObjectURL(url), 100);
        } catch (error) {
            console.error('Download failed:', error);
            alert('Download failed. Please try again.');
        }
    } else {
        // Handle default file (file path)
        const link = document.createElement('a');
        link.href = file;
        link.download = title + '.pdf';
        link.target = '_blank';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    // Update UI
    updateDownloadCount(title);
}

// Download Count Management
function getDownloadCount(title) {
    const counts = JSON.parse(localStorage.getItem('downloadCounts') || '{}');
    return counts[title] || 0;
}

function incrementDownloadCount(title) {
    const counts = JSON.parse(localStorage.getItem('downloadCounts') || '{}');
    counts[title] = (counts[title] || 0) + 1;
    localStorage.setItem('downloadCounts', JSON.stringify(counts));
}

function updateDownloadCount(title) {
    const count = getDownloadCount(title);
    const noteCards = document.querySelectorAll('.note-card');
    
    noteCards.forEach(card => {
        const noteTitle = card.querySelector('.note-title').textContent;
        if (noteTitle === title) {
            const countElement = card.querySelector('.download-count');
            if (countElement) {
                countElement.innerHTML = `<i class="fas fa-eye"></i> ${count}`;
            }
        }
    });
}

// Load Subject from URL Parameter
function loadSubjectFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const subject = urlParams.get('subject');
    
    if (subject) {
        // Find and click the corresponding filter button
        const filterBtn = document.querySelector(`[data-subject="${subject}"]`);
        if (filterBtn) {
            filterBtn.click();
        }
    }
}

// Set Active Navigation Link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || 
            (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Smooth Scroll for Internal Links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('successModal');
    if (modal && e.target === modal) {
        closeModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
        // Close mobile menu if open
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});
