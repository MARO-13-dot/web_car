// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // Fetch products on Products Page from Flask Backend
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        fetch('/products')
            .then(response => response.json())
            .then(data => {
                data.forEach(product => {
                    const card = document.createElement('div');
                    card.className = 'product-card';
                    card.innerHTML = `
                        <img src="${product.image || 'https://via.placeholder.com/300x200'}" alt="${product.name}">
                        <div class="product-info">
                            <h3>${product.name}</h3>
                            <div class="product-price">${product.price} جنيه</div>
                            <p class="product-desc">${product.description}</p>
                            <button class="btn buy-btn" data-name="${product.name}">احجزها</button>
                        </div>
                    `;
                    productsContainer.appendChild(card);
                });

                // Modal elements
                const modal = document.getElementById('booking-modal');
                const closeModal = document.querySelector('.close-modal');
                const modalCarName = document.getElementById('modal-car-name');
                const bookingForm = document.getElementById('modal-booking-form');
                let currentCarName = '';

                // Add event listeners to dynamically created buttons
                const buyButtons = document.querySelectorAll('.buy-btn');
                buyButtons.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        currentCarName = e.target.getAttribute('data-name');
                        modalCarName.textContent = currentCarName;
                        modal.style.display = 'block';
                    });
                });

                // Close modal on click (X) or outside click
                closeModal.onclick = () => modal.style.display = 'none';
                window.onclick = (event) => {
                    if (event.target == modal) modal.style.display = 'none';
                }

                // Handle Modal Form Submission
                bookingForm.onsubmit = (e) => {
                    e.preventDefault();
                    
                    const name = document.getElementById('modal-name').value;
                    const email = document.getElementById('modal-email').value;

                    // إرسال POST Request لـ Flask API
                    fetch('/order', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ 
                            name: name, 
                            email: email, 
                            carName: currentCarName 
                        })
                    })
                    .then(res => res.json())
                    .then(result => {
                        modal.style.display = 'none';
                        bookingForm.reset();
                        alert(result.message || 'تم تسجيل طلبك بنجاح!');
                    })
                    .catch(err => {
                        console.error('Error:', err);
                        alert('حصلت مشكلة أثناء تسجيل الطلب، يرجى المحاولة لاحقاً.');
                    });
                };
            })
            .catch(error => console.error('Error fetching products:', error));
    }

    // Form Validation on Contact Page
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('يا ريت تكتب البيانات كلها عشان نقدر نرد عليك.');
            } else {
                alert('رسالتك وصلتنا بنجاح، شكراً ليك!');
                contactForm.reset();
            }
        });
    }
});
