 const menuItems = [
        {
          id: 1,
          name: "Classic Cheeseburger",
          price: 8.99,
          description:
            "Juicy beef patty with melted cheese, fresh lettuce, tomato, and special sauce.",
          rating: 4.5,
          reviewCount: 128,
        },
        {
          id: 2,
          name: "Pepperoni Pizza",
          price: 12.99,
          description:
            "Fresh dough with tomato sauce, mozzarella cheese, and pepperoni slices.",
          rating: 5,
          reviewCount: 256,
        },
        {
          id: 3,
          name: "Crispy Chicken Wings",
          price: 10.99,
          description:
            "Crispy fried chicken wings served with your choice of sauce.",
          rating: 5,
          reviewCount: 189,
        },
        {
          id: 4,
          name: "French Fries",
          price: 4.99,
          description:
            "Golden crispy fries seasoned with our special blend of spices.",
          rating: 4.5,
          reviewCount: 312,
        },
        {
          id: 5,
          name: "Chocolate Milkshake",
          price: 5.99,
          description:
            "Creamy chocolate milkshake topped with whipped cream and chocolate syrup.",
          rating: 5,
          reviewCount: 167,
        },
        {
          id: 6,
          name: "Veggie Burger",
          price: 9.99,
          description:
            "Plant-based patty with fresh vegetables and special vegan sauce.",
          rating: 4.5,
          reviewCount: 94,
        },
      ];

      const cart = [];
      let cartCount = 0;
      let cartTotal = 0;

      // DOM Elements
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenu = document.getElementById("mobileMenu");
      const cartButton = document.getElementById("cartButton");
      const cartModal = document.getElementById("cartModal");
      const closeCartBtn = document.getElementById("closeCartBtn");
      const cartItemsContainer = document.getElementById("cartItems");
      const cartTotalElement = document.getElementById("cartTotal");
      const cartCountElement = document.getElementById("cartCount");
      const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
      const contactForm = document.getElementById("contactForm");
      const notification = document.getElementById("notification");
      const notificationMessage = document.getElementById(
        "notificationMessage"
      );
      const orderNowBtn = document.getElementById("orderNowBtn");
      const checkoutBtn = document.getElementById("checkoutBtn");

      // Navigation functionality
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", function (e) {
          e.preventDefault();
          const targetId = this.getAttribute("href");
          const targetElement = document.querySelector(targetId);

          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: "smooth",
            });
          }

          // Close mobile menu if open
          if (mobileMenu.classList.contains("hidden") === false) {
            mobileMenu.classList.add("hidden");
          }
        });
      });

      // Mobile menu toggle
      mobileMenuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });

      // Cart functionality
      function updateCart() {
        cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        cartTotal = cart.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );

        cartCountElement.textContent = cartCount;
        cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;

        renderCartItems();
      }

      function renderCartItems() {
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
          cartItemsContainer.innerHTML = `
                    <div class="text-center py-12 text-gray-500">
                        <i class="fas fa-shopping-cart text-5xl mb-4"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
          return;
        }

        cart.forEach((item) => {
          const itemElement = document.createElement("div");
          itemElement.className =
            "flex items-center justify-between py-4 border-b";
          itemElement.innerHTML = `
                    <div class="flex-1">
                        <h4 class="font-bold">${item.name}</h4>
                        <p class="text-gray-600">$${item.price.toFixed(
                          2
                        )} each</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="flex items-center space-x-2">
                            <button class="quantity-btn decrease w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200" data-id="${
                              item.id
                            }">-</button>
                            <span class="font-bold">${item.quantity}</span>
                            <button class="quantity-btn increase w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200" data-id="${
                              item.id
                            }">+</button>
                        </div>
                        <div class="font-bold text-primary">$${(
                          item.price * item.quantity
                        ).toFixed(2)}</div>
                        <button class="remove-btn text-red-500 hover:text-red-700" data-id="${
                          item.id
                        }">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
          cartItemsContainer.appendChild(itemElement);
        });

        // Add event listeners to quantity buttons
        document.querySelectorAll(".quantity-btn").forEach((btn) => {
          btn.addEventListener("click", function () {
            const itemId = parseInt(this.getAttribute("data-id"));
            const item = cart.find((item) => item.id === itemId);

            if (this.classList.contains("increase")) {
              item.quantity++;
            } else if (this.classList.contains("decrease")) {
              if (item.quantity > 1) {
                item.quantity--;
              } else {
                cart.splice(cart.indexOf(item), 1);
              }
            }

            updateCart();
            showNotification("Cart updated!");
          });
        });

        // Add event listeners to remove buttons
        document.querySelectorAll(".remove-btn").forEach((btn) => {
          btn.addEventListener("click", function () {
            const itemId = parseInt(this.getAttribute("data-id"));
            const itemIndex = cart.findIndex((item) => item.id === itemId);

            if (itemIndex > -1) {
              cart.splice(itemIndex, 1);
              updateCart();
              showNotification("Item removed from cart!");
            }
          });
        });
      }

      function addToCart(itemId, itemName, itemPrice) {
        const existingItem = cart.find((item) => item.id === itemId);

        if (existingItem) {
          existingItem.quantity++;
        } else {
          cart.push({
            id: itemId,
            name: itemName,
            price: parseFloat(itemPrice),
            quantity: 1,
          });
        }

        updateCart();
        showNotification(`${itemName} added to cart!`);
      }

      function showNotification(message) {
        notificationMessage.textContent = message;
        notification.classList.remove("translate-y-full");

        setTimeout(() => {
          notification.classList.add("translate-y-full");
        }, 3000);
      }

      // Event Listeners
      cartButton.addEventListener("click", () => {
        cartModal.classList.remove("hidden");
      });

      closeCartBtn.addEventListener("click", () => {
        cartModal.classList.add("hidden");
      });

      // Close cart when clicking outside
      cartModal.addEventListener("click", (e) => {
        if (e.target === cartModal) {
          cartModal.classList.add("hidden");
        }
      });

      // Add to cart buttons
      addToCartButtons.forEach((button) => {
        button.addEventListener("click", function () {
          const itemId = parseInt(this.getAttribute("data-id"));
          const itemName = this.getAttribute("data-name");
          const itemPrice = this.getAttribute("data-price");
          addToCart(itemId, itemName, itemPrice);
        });
      });

      // Order Now button
      orderNowBtn.addEventListener("click", () => {
        window.scrollTo({
          top: document.getElementById("menu").offsetTop - 80,
          behavior: "smooth",
        });
      });

      // Checkout button
      checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
          showNotification("Your cart is empty!");
          return;
        }

        showNotification("Proceeding to checkout...");
        setTimeout(() => {
          cart.length = 0;
          updateCart();
          cartModal.classList.add("hidden");
          showNotification("Order placed successfully!");
        }, 1500);
      });

      // Contact form submission
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        if (!name || !email || !message) {
          showNotification("Please fill in all fields!");
          return;
        }

        // In a real application, you would send this data to a server
        showNotification(
          "Message sent successfully! We will get back to you soon."
        );
        contactForm.reset();
      });

      // Initialize cart
      updateCart();

      // Smooth scroll for anchor links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const targetId = this.getAttribute("href");
          if (targetId === "#") return;

          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: "smooth",
            });
          }
        });
      });

      // Add hover effects to category cards
      document.querySelectorAll(".category-card").forEach((card) => {
        card.addEventListener("mouseenter", function () {
          this.style.transform = "translateY(-10px)";
        });

        card.addEventListener("mouseleave", function () {
          this.style.transform = "translateY(0)";
        });
      });

      // Add hover effects to food cards
      document.querySelectorAll(".food-card").forEach((card) => {
        card.addEventListener("mouseenter", function () {
          this.style.transform = "translateY(-10px)";
        });

        card.addEventListener("mouseleave", function () {
          this.style.transform = "translateY(0)";
        });
      });