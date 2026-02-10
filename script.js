// Mock Book Data
const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 15.99, category: "fiction", sale: false, rating: 4.5, description: "A classic tale of wealth, love, and the American Dream in the 1920s.", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400&auto=format&fit=crop" },
    { id: 2, title: "1984", author: "George Orwell", price: 12.50, category: "fiction", sale: true, discount: 0.3, rating: 4.8, description: "A chilling dystopian novel about surveillance, control, and totalitarianism.", image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?q=80&w=400&auto=format&fit=crop" },
    { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", price: 14.25, category: "fiction", sale: false, rating: 4.7, description: "A profound story of racial injustice and loss of innocence in the deep South.", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400&auto=format&fit=crop" },
    { id: 4, title: "The Hobbit", author: "J.R.R. Tolkien", price: 18.00, category: "fiction", sale: true, discount: 0.2, rating: 4.9, description: "The epic adventure of Bilbo Baggins as he journeys to reclaim a stolen treasure.", image: "https://images.unsplash.com/photo-1621351123001-78c5d9cdd9b4?q=80&w=400&auto=format&fit=crop" },
    { id: 5, title: "Pride and Prejudice", author: "Jane Austen", price: 10.99, category: "fiction", sale: false, rating: 4.4, description: "A witty comedy of manners and romantic misunderstandings in 19th-century England.", image: "https://images.unsplash.com/photo-1512591046440-66440e2fdb6f?q=80&w=400&auto=format&fit=crop" },
    { id: 6, title: "Brave New World", author: "Aldous Huxley", price: 13.45, category: "fiction", sale: true, discount: 0.3, rating: 4.3, description: "A provocative vision of a future society shaped by technology and conditioning.", image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400&auto=format&fit=crop" },
    { id: 7, title: "A Brief History of Time", author: "Stephen Hawking", price: 20.00, category: "non-fiction", sale: false, rating: 4.8, description: "Explores the mysteries of the universe, from the Big Bang to black holes.", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=400&auto=format&fit=crop" },
    { id: 8, title: "Sapiens", author: "Yuval Noah Harari", price: 18.50, category: "non-fiction", sale: true, discount: 0.3, rating: 4.6, description: "A sweeping history of humankind, from ancient roots to the modern age.", image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=400&auto=format&fit=crop" },
    { id: 9, title: "Gitanjali", author: "Rabindranath Tagore", price: 10.00, category: "poetry", sale: false, rating: 4.9, description: "A collection of spiritual and deeply moving poems that won the Nobel Prize.", image: "https://images.unsplash.com/photo-1474932430478-3a7fb9065ba0?q=80&w=400&auto=format&fit=crop" },
    { id: 10, title: "Malgudi Days", author: "R.K. Narayan", price: 12.00, category: "story", sale: true, discount: 0.25, rating: 4.5, description: "Charming short stories set in the fictional town of Malgudi.", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=400&auto=format&fit=crop" },
    { id: 11, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", price: 15.00, category: "regional", sale: true, discount: 0.3, rating: 4.9, description: "The inspiring autobiography of India's former President and aerospace scientist.", image: "https://images.unsplash.com/photo-1513475382585-d06e58bc0e05?q=80&w=400&auto=format&fit=crop" },
    { id: 12, title: "The Alchemist", author: "Paulo Coelho", price: 14.00, category: "fiction", sale: false, rating: 4.7, description: "A magical story about following your dreams and listening to your heart.", image: "https://images.unsplash.com/photo-1532012197367-2d4d9f747d41?q=80&w=400&auto=format&fit=crop" },
    { id: 13, title: "Data Structures", author: "Reema Thareja", price: 25.00, category: "edu", sale: true, discount: 0.3, rating: 4.4, description: "A comprehensive guide to understanding and implementing core data structures.", image: "https://images.unsplash.com/photo-1535905557558-afc4877af26e?q=80&w=400&auto=format&fit=crop" },
    { id: 14, title: "Higher Engineering Math", author: "B.S. Grewal", price: 30.00, category: "edu", sale: true, discount: 0.15, rating: 4.2, description: "A must-have textbook for engineering students covering advanced mathematics.", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=400&auto=format&fit=crop" },
    { id: 15, title: "Atomic Habits", author: "James Clear", price: 22.00, category: "non-fiction", sale: true, discount: 0.3, rating: 4.8, description: "An easy way to build good habits and break bad ones with tiny changes.", image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=400&auto=format&fit=crop" },
    { id: 16, title: "The Power of Habit", author: "Charles Duhigg", price: 18.00, category: "non-fiction", sale: false, rating: 4.5, description: "Explains why habits exist and how they can be changed to improve lives.", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400&auto=format&fit=crop" },
    { id: 17, title: "Half Girlfriend", author: "Chetan Bhagat", price: 12.00, category: "fiction", sale: true, discount: 0.3, rating: 3.8, description: "A contemporary Indian romance about a boy from Bihar and a girl from Delhi.", image: "https://images.unsplash.com/photo-1511108690759-009324a90311?q=80&w=400&auto=format&fit=crop" },
    { id: 18, title: "Pather Panchali", author: "Bibhutibhushan Bandyopadhyay", price: 15.00, category: "regional", sale: false, rating: 4.8, description: "A classic Bengali novel depicting the life and struggles of a village family.", image: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?q=80&w=400&auto=format&fit=crop" },
    { id: 19, title: "The Waste Land", author: "T.S. Eliot", price: 14.00, category: "poetry", sale: true, discount: 0.3, rating: 4.1, description: "A landmark work of modernist poetry reflecting the disillusionment of an era.", image: "https://images.unsplash.com/photo-1455582916367-25f75bfc6710?q=80&w=400&auto=format&fit=crop" },
    { id: 20, title: "Leaves of Grass", author: "Walt Whitman", price: 16.00, category: "poetry", sale: false, rating: 4.3, description: "A celebrated poetry collection that broke traditional forms and praised life.", image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?q=80&w=400&auto=format&fit=crop" },
    { id: 21, title: "Aesop's Fables", author: "Aesop", price: 9.00, category: "story", sale: true, discount: 0.3, rating: 4.6, description: "Timeless moral stories featuring talking animals and valuable life lessons.", image: "https://images.unsplash.com/photo-1512591046440-66440e2fdb6f?q=80&w=400&auto=format&fit=crop" },
    { id: 22, title: "Grimm's Fairy Tales", author: "Brothers Grimm", price: 11.00, category: "story", sale: false, rating: 4.5, description: "A classic collection of European folklore and magical fairy tales.", image: "https://images.unsplash.com/photo-1510172951991-856a654063f9?q=80&w=400&auto=format&fit=crop" },
    { id: 23, title: "Organic Chemistry", author: "Morrison & Boyd", price: 45.00, category: "edu", sale: true, discount: 0.3, rating: 4.0, description: "The definitive textbook for mastering the principles of organic chemistry.", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=400&auto=format&fit=crop" },
    { id: 24, title: "University Physics", author: "Young & Freedman", price: 55.00, category: "edu", sale: true, discount: 0.2, rating: 4.6, description: "A thorough introduction to physics with a focus on problem-solving skills.", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=400&auto=format&fit=crop" }
];

let cart = [];

// DOM Elements
const cartCount = document.getElementById('cart-count');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.querySelector('.close');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

const searchInput = document.getElementById('search-input');
const saleBookList = document.getElementById('sale-book-list');
const festivalBookList = document.getElementById('festival-book-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contact-form');

// Initialize Website
function init() {
    displaySaleBooks();
    displayFestivalBooks('all');
    setupEventListeners();
}

// Display Books on Sale
function displaySaleBooks() {
    const saleBooks = books.filter(book => book.sale);
    saleBookList.innerHTML = saleBooks.map(book => createBookCard(book)).join('');
}

// Display Festival Books with Filtering
function displayFestivalBooks(category = 'all', searchTerm = '') {
    let filteredBooks = books;
    
    if (category !== 'all') {
        filteredBooks = filteredBooks.filter(book => book.category === category);
    }
    
    if (searchTerm) {
        filteredBooks = filteredBooks.filter(book => 
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    festivalBookList.innerHTML = filteredBooks.map(book => createBookCard(book)).join('');
}

// Create Book Card HTML
function createBookCard(book) {
    const displayPrice = book.sale ? (book.price * (1 - book.discount)).toFixed(2) : book.price.toFixed(2);
    const originalPrice = book.sale ? `<span class="original-price">$${book.price.toFixed(2)}</span>` : '';
    const discountBadge = book.sale ? `<span class="discount-badge">-${(book.discount * 100).toFixed(0)}%</span>` : '';
    
    // Generate star rating HTML
    const fullStars = Math.floor(book.rating);
    const hasHalfStar = book.rating % 1 !== 0;
    let starsHtml = '⭐'.repeat(fullStars) + (hasHalfStar ? '½' : '');

    return `
        <div class="book-card">
            ${discountBadge}
            <img src="${book.image}" alt="${book.title}" class="book-image">
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <div class="book-rating">${starsHtml} <span class="rating-value">${book.rating}</span></div>
                <p class="book-description">${book.description}</p>
                <p class="book-price">${originalPrice} $${displayPrice}</p>
                <p class="book-category">${book.category.toUpperCase()}</p>
            </div>
            <button class="btn-add" onclick="addToCart(${book.id})">Add to Cart</button>
        </div>
    `;
}

// Add to Cart
window.addToCart = function(id) {
    const book = books.find(b => b.id === id);
    const finalPrice = book.sale ? book.price * (1 - book.discount) : book.price;
    cart.push({ ...book, finalPrice });
    updateCart();
};

// Update Cart UI
function updateCart() {
    cartCount.innerText = cart.length;
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <span>${item.title}</span>
            <span>$${item.finalPrice.toFixed(2)}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.finalPrice, 0);
    cartTotalPrice.innerText = total.toFixed(2);
}

// Event Listeners
function setupEventListeners() {
    // Cart Modal
    cartBtn.onclick = () => cartModal.style.display = "block";
    closeCartBtn.onclick = () => cartModal.style.display = "none";

    // Close Modals on outside click
    window.onclick = (event) => {
        if (event.target == cartModal) cartModal.style.display = "none";
    };

    // Checkout
    checkoutBtn.onclick = () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        
        // Greeting and Feedback
        alert("🎉 Thank you for your purchase from Book Heaven! Happy Reading!");
        
        const feedback = prompt("We value your feedback! How would you rate your experience with our app? (1-5 stars)");
        if (feedback) {
            alert("Thank you for your " + feedback + "-star rating! We will continue to improve our app quality.");
        }

        cart = [];
        updateCart();
        cartModal.style.display = "none";
    };

    // Search
    searchInput.oninput = (e) => {
        const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
        displayFestivalBooks(activeCategory, e.target.value);
    };

    // Category Filters
    filterBtns.forEach(btn => {
        btn.onclick = () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            displayFestivalBooks(btn.dataset.category, searchInput.value);
        };
    });

    // Contact Form
    contactForm.onsubmit = (e) => {
        e.preventDefault();
        alert("Message sent! We will get back to you soon.");
        contactForm.reset();
    };
}

// Start Application
init();