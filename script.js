// Sample data for destinations
const destinations = {
    'paris': {
        activities: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise', 'Montmartre Walk'],
        food: ['Café de Flore', 'Le Comptoir du Relais', 'L\'As du Fallafel'],
        transport: 'Metro Pass recommended',
        eco: 'Low carbon - excellent public transport'
    },
    'tokyo': {
        activities: ['Senso-ji Temple', 'Shibuya Crossing', 'Tsukiji Market', 'Mount Fuji Day Trip'],
        food: ['Sukiyabashi Jiro', 'Ichiran Ramen', 'Tsukiji Fish Market'],
        transport: 'JR Pass for trains',
        eco: 'Medium carbon - efficient rail system'
    },
    'bali': {
        activities: ['Ubud Rice Terraces', 'Beach Hopping', 'Temple Tours', 'Surfing Lessons'],
        food: ['Warung Biah Biah', 'Locavore', 'Naughty Nuri\'s'],
        transport: 'Scooter rental',
        eco: 'Medium carbon - support eco-resorts'
    },
    'default': {
        activities: ['City Tour', 'Local Markets', 'Cultural Sites', 'Nature Exploration'],
        food: ['Local Restaurants', 'Street Food', 'Fine Dining'],
        transport: 'Public transport & taxis',
        eco: 'Carbon footprint varies by location'
    }
};

// Start planning function
function startPlanning() {
    const destination = document.getElementById('destination').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!destination || !startDate || !endDate) {
        alert('Please fill in all fields to start planning!');
        return;
    }
    
    // Scroll to planner section
    document.getElementById('planner').scrollIntoView({ behavior: 'smooth' });
    
    // Pre-fill destination
    document.getElementById('planDestination').value = destination;
    
    // Show notification
    showNotification('🎉 Great choice! Now let\'s customize your trip...');
}

// Generate itinerary
function generateItinerary() {
    const destination = document.getElementById('planDestination').value.toLowerCase();
    const budget = document.getElementById('budget').value;
    const style = document.getElementById('travelStyle').value;
    const days = document.getElementById('days').value;
    
    if (!destination || !budget || !days) {
        alert('Please fill in all fields!');
        return;
    }
    
    const output = document.getElementById('itineraryOutput');
    output.innerHTML = '<div class="loading">✨ AI is crafting your perfect itinerary...</div>';
    
    // Simulate AI processing
    setTimeout(() => {
        const destData = destinations[destination] || destinations['default'];
        let itinerary = '<div class="itinerary-result">';
        itinerary += `<h3>Your ${days}-Day ${style} Trip to ${capitalizeFirst(destination)}</h3>`;
        itinerary += `<p class="budget-info">💰 Estimated Budget: $${budget} | ${destData.eco}</p>`;
        
        // Generate days
        for (let i = 1; i <= Math.min(days, 7); i++) {
            itinerary += `<div class="itinerary-day">`;
            itinerary += `<h4>Day ${i}</h4>`;
            
            // Morning
            const morningActivity = destData.activities[Math.floor(Math.random() * destData.activities.length)];
            itinerary += `<div class="itinerary-activity">`;
            itinerary += `<strong>🌅 Morning:</strong> ${morningActivity}`;
            itinerary += `</div>`;
            
            // Afternoon
            const lunchSpot = destData.food[Math.floor(Math.random() * destData.food.length)];
            itinerary += `<div class="itinerary-activity">`;
            itinerary += `<strong>☀️ Afternoon:</strong> Lunch at ${lunchSpot}`;
            itinerary += `</div>`;
            
            // Evening
            const eveningActivity = destData.activities[Math.floor(Math.random() * destData.activities.length)];
            itinerary += `<div class="itinerary-activity">`;
            itinerary += `<strong>🌆 Evening:</strong> ${eveningActivity}`;
            itinerary += `</div>`;
            
            itinerary += `</div>`;
        }
        
        // Add smart bundle suggestion
        itinerary += `<div class="bundle-offer">`;
        itinerary += `<h4>💎 Smart Bundle Available!</h4>`;
        itinerary += `<p>Save $${Math.floor(budget * 0.3)} by booking Flight + Hotel + Activities together</p>`;
        itinerary += `<button class="btn-primary" onclick="bookBundle()">Book Bundle Now</button>`;
        itinerary += `</div>`;
        
        // Transport info
        itinerary += `<div class="transport-info">`;
        itinerary += `<strong>🚗 Transportation:</strong> ${destData.transport}`;
        itinerary += `</div>`;
        
        itinerary += '</div>';
        
        output.innerHTML = itinerary;
        showNotification('✅ Your itinerary is ready!');
    }, 2000);
}

// Book bundle function
function bookBundle() {
    showNotification('🎉 Redirecting to booking... (Demo mode)');
}

// Helper function to capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Notification system
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: #4A90E2;
                color: white;
                padding: 1rem 2rem;
                border-radius: 10px;
                box-shadow: 0 5px 20px rgba(0,0,0,0.3);
                z-index: 10000;
                animation: slideIn 0.3s ease-out;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            .loading {
                text-align: center;
                padding: 3rem;
                font-size: 1.2rem;
                color: #666;
            }
            
            .itinerary-result h3 {
                color: var(--primary);
                margin-bottom: 1rem;
            }
            
            .budget-info {
                background: #e8f4f8;
                padding: 0.75rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }
            
            .bundle-offer {
                background: linear-gradient(135deg, #FFD700, #FFA500);
                padding: 1.5rem;
                border-radius: 10px;
                margin: 1.5rem 0;
                text-align: center;
            }
            
            .bundle-offer h4 {
                margin-bottom: 0.5rem;
            }
            
            .transport-info {
                background: #f0f0f0;
                padding: 1rem;
                border-radius: 8px;
                margin-top: 1rem;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add some interactivity to community cards
document.addEventListener('DOMContentLoaded', () => {
    const communityCards = document.querySelectorAll('.community-card');
    communityCards.forEach(card => {
        card.addEventListener('click', () => {
            showNotification('📖 Opening trip details... (Demo mode)');
        });
    });
});

// Price tracking simulation
function trackPrice() {
    showNotification('🔔 Price tracking enabled! We\'ll notify you of deals.');
}

// Carbon footprint calculator
function calculateCarbon(destination, transport) {
    const carbonData = {
        'flight': 0.255, // kg CO2 per km
        'train': 0.041,
        'bus': 0.089,
        'car': 0.192
    };
    
    // Simplified calculation
    const distance = 1000; // example distance
    const carbon = (carbonData[transport] || 0.1) * distance;
    
    return {
        total: carbon.toFixed(2),
        trees: Math.ceil(carbon / 21), // trees needed to offset
        comparison: carbon < 100 ? 'Low impact' : carbon < 300 ? 'Medium impact' : 'High impact'
    };
}

console.log('🌍 TripFusion loaded successfully!');
console.log('💡 Tip: Try planning a trip to Paris, Tokyo, or Bali for demo data');
