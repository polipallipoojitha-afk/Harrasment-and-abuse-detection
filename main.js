// DOM manipulation and UI functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize charts
    initCharts();
});

function initApp() {
    console.log('Guardian AI initialized');
    // Any initialization code here
}

function setupEventListeners() {
    // Setup drag and drop for file uploads
    setupDragAndDrop('whatsapp-upload-area');
    setupDragAndDrop('email-upload-area');
    
    // Add any other event listeners here
}

function setupDragAndDrop(elementId) {
    const dropArea = document.getElementById(elementId);
    
    if (!dropArea) return;
    
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, unhighlight, false);
    });
    
    function highlight() {
        dropArea.style.borderColor = '#4361ee';
        dropArea.style.backgroundColor = 'rgba(67, 97, 238, 0.05)';
    }
    
    function unhighlight() {
        dropArea.style.borderColor = '#e9ecef';
        dropArea.style.backgroundColor = 'transparent';
    }
    
    dropArea.addEventListener('drop', handleDrop, false);
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files, elementId);
    }
}

function handleFiles(files, elementId) {
    if (files.length > 0) {
        console.log('File dropped:', files[0].name);
        // Here you would typically process the file
        // For now, we'll just show a success message
        const dropArea = document.getElementById(elementId);
        const icon = dropArea.querySelector('i');
        const text = dropArea.querySelector('p:first-of-type');
        
        icon.className = 'fas fa-check-circle';
        icon.style.color = '#25d366';
        text.textContent = `File ready: ${files[0].name}`;
        
        // Add a button to remove the file
        if (!dropArea.querySelector('.btn-remove')) {
            const removeBtn = document.createElement('button');
            removeBtn.className = 'btn-secondary btn-remove';
            removeBtn.textContent = 'Remove File';
            removeBtn.onclick = function() {
                resetDropArea(dropArea);
            };
            dropArea.appendChild(removeBtn);
        }
    }
}

function resetDropArea(dropArea) {
    const icon = dropArea.querySelector('i');
    const text = dropArea.querySelector('p:first-of-type');
    const note = dropArea.querySelector('.upload-note');
    const removeBtn = dropArea.querySelector('.btn-remove');
    
    icon.className = 'fas fa-cloud-upload-alt';
    icon.style.color = '';
    text.textContent = 'Drag & Drop your file here';
    note.style.display = 'block';
    
    if (removeBtn) {
        removeBtn.remove();
    }
}

function openWhatsAppModal() {
    document.getElementById('whatsapp-modal').style.display = 'flex';
}

function openEmailModal() {
    document.getElementById('email-modal').style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function openTab(tabId) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => tab.classList.remove('active'));
    
    // Deactivate all tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    // Activate the selected tab
    document.getElementById(tabId).classList.add('active');
    
    // Find the button that matches the tabId and activate it
    const activeBtn = Array.from(tabButtons).find(btn => 
        btn.textContent.toLowerCase().includes(tabId.split('-')[0])
    );
    if (activeBtn) activeBtn.classList.add('active');
}

function analyzeWhatsApp() {
    // Show loading overlay
    document.getElementById('loading-overlay').style.display = 'flex';
    
    // Simulate analysis process
    setTimeout(() => {
        // Hide loading overlay
        document.getElementById('loading-overlay').style.display = 'none';
        
        // Close modal
        closeModal('whatsapp-modal');
        
        // Show results modal
        document.getElementById('results-modal').style.display = 'flex';
    }, 3000);
}

function analyzeEmails() {
    // Show loading overlay
    document.getElementById('loading-overlay').style.display = 'flex';
    
    // Simulate analysis process
    setTimeout(() => {
        // Hide loading overlay
        document.getElementById('loading-overlay').style.display = 'none';
        
        // Close modal
        closeModal('email-modal');
        
        // Show results modal
        document.getElementById('results-modal').style.display = 'flex';
    }, 3000);
}

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});