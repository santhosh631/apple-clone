/* Global JavaScript (Header, Search, Cart, Footer) */

document.addEventListener("DOMContentLoaded", () => {
  initSearch();
  initBagDropdown();
  initMobileMenu();
  initFooterAccordions();
  updateCartBadge();
});

/* Search Overlay Logic */
function initSearch() {
  const searchBtn = document.getElementById("nav-search-btn");
  const searchOverlay = document.getElementById("search-overlay");
  const searchClose = document.getElementById("search-close");
  const searchInput = document.getElementById("search-input");

  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener("click", (e) => {
      e.preventDefault();
      searchOverlay.classList.add("active");
      document.body.style.overflow = "hidden"; // Prevent scrolling
      setTimeout(() => searchInput && searchInput.focus(), 300);
    });
  }

  if (searchClose && searchOverlay) {
    searchClose.addEventListener("click", () => {
      searchOverlay.classList.remove("active");
      document.body.style.overflow = "";
    });
  }

  // Close overlay on clicking outside the search box
  if (searchOverlay) {
    searchOverlay.addEventListener("click", (e) => {
      if (e.target === searchOverlay) {
        searchOverlay.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  }
}

/* Shopping Bag Dropdown Logic */
function initBagDropdown() {
  const bagBtn = document.getElementById("nav-bag-btn");
  const bagDropdown = document.getElementById("shopping-bag-dropdown");

  if (bagBtn && bagDropdown) {
    bagBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      bagDropdown.classList.toggle("active");
      
      // Close mobile menu or search if open
      const mobileMenu = document.getElementById("mobile-menu-overlay");
      const header = document.querySelector("header.globalheader");
      if (mobileMenu && mobileMenu.classList.contains("active")) {
        mobileMenu.classList.remove("active");
        header.classList.remove("active-menu");
      }

      if (bagDropdown.classList.contains("active")) {
        renderCartDropdown();
      }
    });

    // Close when clicking anywhere else
    document.addEventListener("click", (e) => {
      if (!bagDropdown.contains(e.target) && e.target !== bagBtn && !bagBtn.contains(e.target)) {
        bagDropdown.classList.remove("active");
      }
    });
  }
}

/* Mobile Menu Panel Logic */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-toggle-btn");
  const mobileMenu = document.getElementById("mobile-menu-overlay");
  const header = document.querySelector("header.globalheader");

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
      header.classList.toggle("active-menu");
      
      // Toggle overflow scrolling on body
      if (mobileMenu.classList.contains("active")) {
        document.body.style.overflow = "hidden";
        // Close bag dropdown
        const bagDropdown = document.getElementById("shopping-bag-dropdown");
        if (bagDropdown) bagDropdown.classList.remove("active");
      } else {
        document.body.style.overflow = "";
      }
    });
  }
}

/* Footer accordion lists for mobile screen sizes */
function initFooterAccordions() {
  const headers = document.querySelectorAll(".footer-directory-col h3");
  
  headers.forEach(header => {
    header.addEventListener("click", () => {
      // Toggle current section
      const col = header.parentElement;
      col.classList.toggle("expanded");
    });
  });
}

/* LocalStorage Shopping Cart Methods */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("apple_clone_cart")) || [];
  } catch (e) {
    return [];
  }
}

bin_saveCart = function saveCart(cart) {
  localStorage.setItem("apple_clone_cart", JSON.stringify(cart));
  updateCartBadge();
}

function saveCart(cart) {
  localStorage.setItem("apple_clone_cart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(item) {
  const cart = getCart();
  // Generate random id to avoid duplication checks or stack quantities
  item.id = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  cart.push(item);
  saveCart(cart);
  
  // Open bag dropdown to show the user the product was added
  const bagDropdown = document.getElementById("shopping-bag-dropdown");
  if (bagDropdown) {
    setTimeout(() => {
      bagDropdown.classList.add("active");
      renderCartDropdown();
    }, 300);
  }
}

function removeFromCart(itemId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== itemId);
  saveCart(cart);
  renderCartDropdown();
}

function updateCartBadge() {
  const cart = getCart();
  const badges = document.querySelectorAll(".bag-badge");
  
  badges.forEach(badge => {
    if (cart.length > 0) {
      badge.textContent = cart.length;
      badge.style.display = "flex";
    } else {
      badge.style.display = "none";
    }
  });
}

function renderCartDropdown() {
  const itemsContainer = document.getElementById("bag-items-list");
  const cart = getCart();

  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `<div class="bag-empty-msg">Your Bag is empty.</div>`;
    return;
  }

  let html = "";
  cart.forEach(item => {
    html += `
      <div class="bag-item-preview">
        <div class="bag-item-info">
          <span class="bag-item-name">${item.name}</span>
          <span class="bag-item-details">${item.color} | ${item.storage}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <span class="bag-item-price">₹${item.price.toLocaleString("en-IN")}</span>
          <a href="#" class="remove-cart-item" data-id="${item.id}" style="color: var(--apple-accent); font-size: 11px; font-weight: 500;">Remove</a>
        </div>
      </div>
    `;
  });

  itemsContainer.innerHTML = html;

  // Add click handlers for remove links
  const removeLinks = itemsContainer.querySelectorAll(".remove-cart-item");
  removeLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const itemId = link.getAttribute("data-id");
      removeFromCart(itemId);
    });
  });
}

// Export functions to global window for other files
window.addToCart = addToCart;
window.getCart = getCart;
window.saveCart = saveCart;
window.updateCartBadge = updateCartBadge;
window.renderCartDropdown = renderCartDropdown;
window.removeFromCart = removeFromCart;
