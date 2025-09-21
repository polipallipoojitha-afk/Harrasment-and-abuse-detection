// Chart initialization and management

function initCharts() {
    createThreatChart();
    // Add other chart initializations here
}

function createThreatChart() {
    const ctx = document.getElementById('threatChart').getContext('2d');
    
    // Sample data - in a real application, this would come from your detection results
    const data = {
        labels: ['Verbal Harassment', 'Hate Speech', 'Sexual Content', 'Threats', 'Bullying', 'Discrimination'],
        datasets: [{
            label: 'Detected Incidents',
            data: [12, 8, 15, 6, 10, 7],
            backgroundColor: [
                'rgba(67, 97, 238, 0.7)',
                'rgba(249, 65, 68, 0.7)',
                'rgba(247, 37, 133, 0.7)',
                'rgba(58, 12, 163, 0.7)',
                'rgba(249, 199, 79, 0.7)',
                'rgba(46, 196, 182, 0.7)'
            ],
            borderColor: [
                'rgb(67, 97, 238)',
                'rgb(249, 65, 68)',
                'rgb(247, 37, 133)',
                'rgb(58, 12, 163)',
                'rgb(249, 199, 79)',
                'rgb(46, 196, 182)'
            ],
            borderWidth: 1
        }]
    };
    
    const config = {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Incidents'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Harassment Type'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Harassment Detection by Type'
                }
            }
        }
    };
    
    new Chart(ctx, config);
}

function updateCharts(analysisData) {
    // This function would update charts with new data from analysis
    // For now, we'll just log the data
    console.log('Updating charts with:', analysisData);
}

// Function to create a severity distribution chart
function createSeverityChart(ctx, severityData) {
    const data = {
        labels: ['Low', 'Medium', 'High', 'Critical'],
        datasets: [{
            label: 'Severity Distribution',
            data: severityData,
            backgroundColor: [
                'rgba(76, 201, 240, 0.7)',
                'rgba(249, 199, 79, 0.7)',
                'rgba(247, 37, 133, 0.7)',
                'rgba(249, 65, 68, 0.7)'
            ],
            borderColor: [
                'rgb(76, 201, 240)',
                'rgb(249, 199, 79)',
                'rgb(247, 37, 133)',
                'rgb(249, 65, 68)'
            ],
            borderWidth: 1
        }]
    };
    
    const config = {
        type: 'doughnut',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Severity Distribution'
                }
            }
        }
    };
    
    return new Chart(ctx, config);
}

// Function to create a timeline chart
function createTimelineChart(ctx, timelineData) {
    const labels = timelineData.map((_, index) => `Message ${index + 1}`);
    const data = {
        labels: labels,
        datasets: [{
            label: 'Severity Score',
            data: timelineData,
            fill: false,
            borderColor: 'rgb(247, 37, 133)',
            tension: 0.1
        }]
    };
    
    const config = {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            scales: {
                y: {
                    min: 0,
                    max: 1,
                    title: {
                        display: true,
                        text: 'Severity'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Message Sequence'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Harassment Severity Timeline'
                }
            }
        }
    };
    
    return new Chart(ctx, config);
}