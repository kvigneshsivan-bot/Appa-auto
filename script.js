// Form Submission Handler
function submitBooking(event) {
    event.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const date = document.getElementById('date').value;
    const vehicle = document.getElementById('vehicle').value;
    const passengers = document.getElementById('passengers').value;
    const time = document.getElementById('time').value;
    const message = document.getElementById('message').value;

    // Validate phone number
    if (!/^\d{10}$/.test(phone)) {
        alert('கூடிய 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்');
        return;
    }

    // Validate passengers
    if (vehicle === 'sumo' && passengers > 10) {
        alert('சுமோ அதிகபட்சம் 10 பயணிகளை கொண்டு செல்லலாம்');
        return;
    }

    // Create WhatsApp message in Tamil
    const vehicleType = vehicle === '4-wheel-auto' ? '4-சக்கர ஆட்டோ' : 'சுமோ';
    const whatsappMessage = `🚗 *புதிய முன்பதிவு கோரிக்கை* 🚗

*பயணியின் விவரங்கள்:*
பெயர்: ${name}
தொலைபேசி: +91${phone}

*பயணத் திவரங்கள்:*
எங்கிருந்து: ${from}
எங்கு செல்ல விரும்புகிறீர்கள்: ${to}
திகதி: ${date}
நேரம்: ${time}

*வாகன வகை:* ${vehicleType}
*பயணிகளின் எண்ணிக்கை:* ${passengers}

${message ? `*சிறப்பு கோரிக்கைகள்:* ${message}` : ''}

---
அப்பா ஆட்டோ வலைத்தளத்திலிருந்து பெறப்பட்டுள்ளது
முன்பதிவு நேரம்: ${new Date().toLocaleString()}`;

    // Store booking data in localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push({
        name,
        phone,
        from,
        to,
        date,
        vehicle,
        passengers,
        time,
        message,
        bookingTime: new Date().toLocaleString()
    });
    localStorage.setItem('bookings', JSON.stringify(bookings));

    // Reset form
    document.querySelector('.booking-form').reset();

    // Show processing message
    const processingMsg = document.createElement('div');
    processingMsg.style.cssText = 'position: fixed; top: 20px; right: 20px; background-color: #3498db; color: white; padding: 20px; border-radius: 5px; z-index: 1000; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);';
    processingMsg.innerHTML = '⏳ WhatsApp திறக்கப்படுகிறது... தயவு செய்து காத்திருங்கள்...';
    document.body.appendChild(processingMsg);

    // Create WhatsApp link
    const ownerPhone = '919360207535'; // Owner's phone number in international format
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappLink = `https://wa.me/${ownerPhone}?text=${encodedMessage}`;

    // Open WhatsApp after a short delay
    setTimeout(() => {
        window.open(whatsappLink, '_blank');
        
        processingMsg.style.backgroundColor = '#27ae60';
        processingMsg.innerHTML = '✓ Booking received. Appa Auto will contact you shortly. Please share where you would like to go.';
        
        setTimeout(() => {
            processingMsg.remove();
        }, 4000);
    }, 500);
}

// Image Upload Handler
function uploadImage(vehicleType) {
    const fileInput = document.getElementById(vehicleType + '-upload');
    const file = fileInput.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const imgElement = document.getElementById(vehicleType + '-img');
            imgElement.src = e.target.result;
            // Store image in localStorage
            localStorage.setItem(vehicleType + '-image', e.target.result);
        };
        reader.readAsDataURL(file);
    }
}

// Load stored images on page load
window.addEventListener('DOMContentLoaded', function () {
    const vehicles = ['auto1', 'auto2', 'auto3', 'sumo'];
    vehicles.forEach(vehicle => {
        const storedImage = localStorage.getItem(vehicle + '-image');
        if (storedImage) {
            document.getElementById(vehicle + '-img').src = storedImage;
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Modal functions
function openImageModal() {
    document.getElementById('imageModal').style.display = 'block';
}

function closeImageModal() {
    document.getElementById('imageModal').style.display = 'none';
}

// Close modal when clicking outside of it
window.addEventListener('click', function (event) {
    const modal = document.getElementById('imageModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.info-card, .vehicle-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Phone number formatting
document.getElementById('phone').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '').slice(0, 10);
    e.target.value = value;
});

// Date validation - prevent past dates
document.getElementById('date').addEventListener('change', function () {
    const selectedDate = new Date(this.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert('தயவு செய்து எதிர்கால திகதியை தேர்ந்தெடுக்கவும்');
        this.value = '';
    }
});

// Show alert with instructions on page load
window.addEventListener('load', function () {
    // Check if this is first visit
    if (!localStorage.getItem('visited')) {
        localStorage.setItem('visited', 'true');
        console.log('அப்பா ஆட்டோ பயண முன்பதிவு வலைத்தளத்திற்கு வரவேற்கிறோம்!');
    }
});
