
const canteenName = "RGUKT Canteen";
const gstRate = 5;

let cartItems = [];
let customerName = "";

// MODULE 1: JavaScript Variables and Scope

function exploreScope() {
    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    function calculateBill() {
        let total = price * quantity;
        return total;
    }

    function cart() {
        let total = 500;

        function displayTotal() {
            return total;
        }

        return displayTotal();
    }

    let blockMessage = "";

    if (true) {
        let discount = 50;
        const gst = 5;
        blockMessage = "Discount: " + discount + ", GST: " + gst;
    }

    let result =
        "Global Scope: " + canteenName +
        " | Function Scope: ₹" + calculateBill() +
        " | Block Scope: " + blockMessage +
        " | Lexical Scope: ₹" + cart() +
        " | var: " + foodItem;

    document.getElementById("scopeResult").textContent = result;
    console.log(result);
}

// MODULE 2: JavaScript Functions

function calculateTotal(price, quantity) {
    return price * quantity;
}

function declaration() {
    let total = calculateTotal(100, 2);
    document.getElementById("functionResult").textContent =
        "Function Declaration: Total = ₹" + total;
}

const calculateGST = function(amount) {
    return amount * 0.05;
};

function expression() {
    let gst = calculateGST(500);
    document.getElementById("functionResult").textContent =
        "Function Expression: GST = ₹" + gst;
}

const calculateDiscount = (amount) => amount * 0.10;

function arrow() {
    let discount = calculateDiscount(500);
    document.getElementById("functionResult").textContent =
        "Arrow Function: Discount = ₹" + discount;
}

document.getElementById("anonymousBtn").addEventListener("click", function() {
    document.getElementById("functionResult").textContent =
        "Anonymous Function: Button clicked";
});

function iife() {
    (function() {
        document.getElementById("functionResult").textContent =
            "Canteen Application Initialized";
    })();
}

function parameterFunction() {
    function addToCartExample(item, quantity) {
        return item + " Quantity: " + quantity;
    }

    function welcome() {
        return "Welcome to RGUKT Canteen";
    }

    function showMessage() {
        console.log("Order placed successfully");
    }

    let bill = calculateTotal(100, 3);
    showMessage();

    document.getElementById("functionResult").textContent =
        addToCartExample("Biryani", 2) +
        " | " + welcome() +
        " | Bill: ₹" + bill;
}

// MODULE 3: JavaScript Events

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    document.getElementById("mouseResult").textContent =
        "Click Event Detected";
});

mouseBtn.addEventListener("mouseover", function() {
    document.getElementById("mouseResult").textContent =
        "Mouse Over Event Detected";
});

mouseBtn.addEventListener("mouseout", function() {
    document.getElementById("mouseResult").textContent =
        "Mouse Out Event Detected";
});

mouseBtn.addEventListener("dblclick", function() {
    document.getElementById("mouseResult").textContent =
        "Double Click Event Detected";
});

document.getElementById("keyInput").addEventListener("keydown", function(event) {
    document.getElementById("keyResult").textContent =
        "Key Pressed: " + event.key;
});

document.getElementById("keyInput").addEventListener("keyup", function(event) {
    console.log("Key released: " + event.key);
});

document.getElementById("keyboardBtn").addEventListener("click", function() {
    document.getElementById("keyInput").focus();
});

const testName = document.getElementById("testName");

testName.addEventListener("focus", function() {
    document.getElementById("formResult").textContent =
        "Input field selected";
});

testName.addEventListener("blur", function() {
    console.log("Input field lost focus");
});

document.getElementById("testForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formResult").textContent =
        "Welcome " + testName.value;
});

// MODULE 4: JavaScript Event Triggers

function inlineMessage() {
    document.getElementById("triggerResult").textContent =
        "Inline Event Handling Executed";
}

document.getElementById("domBtn").onclick = function() {
    document.getElementById("triggerResult").textContent =
        "DOM Event Property Executed";
};

function listenerMessage() {
    document.getElementById("triggerResult").textContent =
        "addEventListener Executed";
}

const listenerBtn = document.getElementById("listenerBtn");

listenerBtn.addEventListener("click", listenerMessage);

document.getElementById("removeBtn").addEventListener("click", function() {
    listenerBtn.removeEventListener("click", listenerMessage);

    document.getElementById("triggerResult").textContent =
        "Event Listener Removed";
});

// click()

document.getElementById("realAddBtn").addEventListener("click", function() {
    addToCart("Veg Fried Rice", 80);
});

document.getElementById("autoAddBtn").addEventListener("click", function() {
    document.getElementById("realAddBtn").click();
});

// Custom Events

document.getElementById("customBtn").addEventListener("click", function() {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);
});

document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerResult").textContent =
        "Order ID: " + event.detail.orderId +
        " Status: " + event.detail.status;
});

// MODULE 5: JavaScript Popup Boxes

function alertBox() {
    alert("Order placed successfully!");
}

function confirmBox() {
    let result = confirm("Do you want to place the order?");

    if (result) {
        document.getElementById("popupResult").textContent =
            "Order Confirmed";
    } else {
        document.getElementById("popupResult").textContent =
            "Order Cancelled";
    }
}

function promptBox() {
    let name = prompt("Enter your name:");

    if (name && name.trim() !== "") {
        customerName = name.trim();

        document.getElementById("popupResult").textContent =
            "Welcome " + customerName;
    }
}

// MINI APPLICATION: Food Menu and Shopping Cart

function addToCart(name, price) {
    let item = cartItems.find(function(food) {
        return food.name === name;
    });

    if (item) {
        item.quantity++;
    } else {
        cartItems.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();

    document.getElementById("cartItems").dispatchEvent(
        new Event("itemAdded")
    );
}

document.getElementById("cartItems").addEventListener("itemAdded", function() {
    console.log("Cart Updated");
});

document.querySelectorAll(".addBtn").forEach(function(button) {
    button.addEventListener("click", function() {
        addToCart(button.dataset.name, Number(button.dataset.price));
    });
});

function displayCart() {
    let cart = document.getElementById("cartItems");

    cart.innerHTML = "";

    let subtotal = 0;
    let count = 0;

    if (cartItems.length === 0) {
        cart.innerHTML = "Your cart is empty.";
    }

    cartItems.forEach(function(item, index) {
        let amount = item.price * item.quantity;

        subtotal += amount;
        count += item.quantity;

        let div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <b>${item.name}</b><br>
                ₹${item.price} × ${item.quantity}
                = ₹${amount}
            </div>

            <div>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

        cart.appendChild(div);
    });

    let gst = subtotal * gstRate / 100;

    let discount = subtotal >= 200
        ? calculateDiscount(subtotal)
        : 0;

    let total = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("total").textContent =
        total.toFixed(2);

    document.getElementById("cartCount").textContent =
        count + " items";
}

function changeQuantity(index, value) {
    cartItems[index].quantity += value;

    if (cartItems[index].quantity <= 0) {
        cartItems.splice(index, 1);
    }

    displayCart();
}

function removeItem(index) {
    cartItems.splice(index, 1);
    displayCart();
}

// FOOD IMAGES

const foodImages = {
    "Veg Fried Rice": "images/veg-fried-rice.jpg.jpg",
    "Chicken Biryani": "images/chicken-biryani.jpg.jpg",
    "Masala Dosa": "images/masala-dosa.jpg.jpg",
    "Sandwich": "images/sandwich.jpg.jpg",
    "Fresh Juice": "images/fresh-juice.jpg.jpg"
};

// Display Food Images

document.querySelectorAll(".food-card").forEach(function(card) {

    const addButton = card.querySelector(".addBtn");

    if (!addButton) return;

    const foodName = addButton.dataset.name;
    const imagePath = foodImages[foodName];

    if (imagePath) {

        const img = document.createElement("img");

        img.src = imagePath;
        img.alt = foodName;
        img.className = "food-image";

        card.insertBefore(img, card.firstChild);
    }

});

// Search Food Items

document.getElementById("searchFood").addEventListener("input", function() {
    let search = this.value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(function(card) {
        let name = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = name.includes(search) ? "" : "none";
    });
});

// Place Order

function placeOrder() {
    if (cartItems.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let result = confirm("Do you want to place the order?");

    if (result) {
        let name = customerName || prompt("Enter your name:");

        if (!name || name.trim() === "") {
            return;
        }

        customerName = name.trim();

        let total = document.getElementById("total").textContent;

        alert("Order placed successfully!");

        document.getElementById("orderResult").textContent =
            "Thank you " + customerName +
            "! Your order is successful. Total: ₹" + total;

        cartItems = [];
        displayCart();

    } else {
        document.getElementById("orderResult").textContent =
            "Order Cancelled";
    }
}

// IIFE

(function() {
    console.log("Canteen Application Initialized");
})();

// Window and Document Events

document.addEventListener("DOMContentLoaded", function() {
    console.log("Page is ready");
});

window.addEventListener("resize", function() {
    console.log("Window resized");
});

window.addEventListener("scroll", function() {
    console.log("Page scrolling");
});

displayCart();


const canteenName = "RGUKT Canteen";
const gstRate = 5;

let cartItems = [];
let customerName = "";

// MODULE 1: JavaScript Variables and Scope

function exploreScope() {
    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    function calculateBill() {
        let total = price * quantity;
        return total;
    }

    function cart() {
        let total = 500;

        function displayTotal() {
            return total;
        }

        return displayTotal();
    }

    let blockMessage = "";

    if (true) {
        let discount = 50;
        const gst = 5;
        blockMessage = "Discount: " + discount + ", GST: " + gst;
    }

    let result =
        "Global Scope: " + canteenName +
        " | Function Scope: ₹" + calculateBill() +
        " | Block Scope: " + blockMessage +
        " | Lexical Scope: ₹" + cart() +
        " | var: " + foodItem;

    document.getElementById("scopeResult").textContent = result;
    console.log(result);
}

// MODULE 2: JavaScript Functions

function calculateTotal(price, quantity) {
    return price * quantity;
}

function declaration() {
    let total = calculateTotal(100, 2);
    document.getElementById("functionResult").textContent =
        "Function Declaration: Total = ₹" + total;
}

const calculateGST = function(amount) {
    return amount * 0.05;
};

function expression() {
    let gst = calculateGST(500);
    document.getElementById("functionResult").textContent =
        "Function Expression: GST = ₹" + gst;
}

const calculateDiscount = (amount) => amount * 0.10;

function arrow() {
    let discount = calculateDiscount(500);
    document.getElementById("functionResult").textContent =
        "Arrow Function: Discount = ₹" + discount;
}

document.getElementById("anonymousBtn").addEventListener("click", function() {
    document.getElementById("functionResult").textContent =
        "Anonymous Function: Button clicked";
});

function iife() {
    (function() {
        document.getElementById("functionResult").textContent =
            "Canteen Application Initialized";
    })();
}

function parameterFunction() {
    function addToCartExample(item, quantity) {
        return item + " Quantity: " + quantity;
    }

    function welcome() {
        return "Welcome to RGUKT Canteen";
    }

    function showMessage() {
        console.log("Order placed successfully");
    }

    let bill = calculateTotal(100, 3);
    showMessage();

    document.getElementById("functionResult").textContent =
        addToCartExample("Biryani", 2) +
        " | " + welcome() +
        " | Bill: ₹" + bill;
}

// MODULE 3: JavaScript Events

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    document.getElementById("mouseResult").textContent =
        "Click Event Detected";
});

mouseBtn.addEventListener("mouseover", function() {
    document.getElementById("mouseResult").textContent =
        "Mouse Over Event Detected";
});

mouseBtn.addEventListener("mouseout", function() {
    document.getElementById("mouseResult").textContent =
        "Mouse Out Event Detected";
});

mouseBtn.addEventListener("dblclick", function() {
    document.getElementById("mouseResult").textContent =
        "Double Click Event Detected";
});

document.getElementById("keyInput").addEventListener("keydown", function(event) {
    document.getElementById("keyResult").textContent =
        "Key Pressed: " + event.key;
});

document.getElementById("keyInput").addEventListener("keyup", function(event) {
    console.log("Key released: " + event.key);
});

document.getElementById("keyboardBtn").addEventListener("click", function() {
    document.getElementById("keyInput").focus();
});

const testName = document.getElementById("testName");

testName.addEventListener("focus", function() {
    document.getElementById("formResult").textContent =
        "Input field selected";
});

testName.addEventListener("blur", function() {
    console.log("Input field lost focus");
});

document.getElementById("testForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formResult").textContent =
        "Welcome " + testName.value;
});

// MODULE 4: JavaScript Event Triggers

function inlineMessage() {
    document.getElementById("triggerResult").textContent =
        "Inline Event Handling Executed";
}

document.getElementById("domBtn").onclick = function() {
    document.getElementById("triggerResult").textContent =
        "DOM Event Property Executed";
};

function listenerMessage() {
    document.getElementById("triggerResult").textContent =
        "addEventListener Executed";
}

const listenerBtn = document.getElementById("listenerBtn");

listenerBtn.addEventListener("click", listenerMessage);

document.getElementById("removeBtn").addEventListener("click", function() {
    listenerBtn.removeEventListener("click", listenerMessage);

    document.getElementById("triggerResult").textContent =
        "Event Listener Removed";
});

// click()

document.getElementById("realAddBtn").addEventListener("click", function() {
    addToCart("Veg Fried Rice", 80);
});

document.getElementById("autoAddBtn").addEventListener("click", function() {
    document.getElementById("realAddBtn").click();
});

// Custom Events

document.getElementById("customBtn").addEventListener("click", function() {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);
});

document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerResult").textContent =
        "Order ID: " + event.detail.orderId +
        " Status: " + event.detail.status;
});

// MODULE 5: JavaScript Popup Boxes

function alertBox() {
    alert("Order placed successfully!");
}

function confirmBox() {
    let result = confirm("Do you want to place the order?");

    if (result) {
        document.getElementById("popupResult").textContent =
            "Order Confirmed";
    } else {
        document.getElementById("popupResult").textContent =
            "Order Cancelled";
    }
}

function promptBox() {
    let name = prompt("Enter your name:");

    if (name && name.trim() !== "") {
        customerName = name.trim();

        document.getElementById("popupResult").textContent =
            "Welcome " + customerName;
    }
}

// MINI APPLICATION: Food Menu and Shopping Cart

function addToCart(name, price) {
    let item = cartItems.find(function(food) {
        return food.name === name;
    });

    if (item) {
        item.quantity++;
    } else {
        cartItems.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();

    document.getElementById("cartItems").dispatchEvent(
        new Event("itemAdded")
    );
}

document.getElementById("cartItems").addEventListener("itemAdded", function() {
    console.log("Cart Updated");
});

document.querySelectorAll(".addBtn").forEach(function(button) {
    button.addEventListener("click", function() {
        addToCart(button.dataset.name, Number(button.dataset.price));
    });
});

function displayCart() {
    let cart = document.getElementById("cartItems");

    cart.innerHTML = "";

    let subtotal = 0;
    let count = 0;

    if (cartItems.length === 0) {
        cart.innerHTML = "Your cart is empty.";
    }

    cartItems.forEach(function(item, index) {
        let amount = item.price * item.quantity;

        subtotal += amount;
        count += item.quantity;

        let div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <b>${item.name}</b><br>
                ₹${item.price} × ${item.quantity}
                = ₹${amount}
            </div>

            <div>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

        cart.appendChild(div);
    });

    let gst = subtotal * gstRate / 100;

    let discount = subtotal >= 200
        ? calculateDiscount(subtotal)
        : 0;

    let total = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("total").textContent =
        total.toFixed(2);

    document.getElementById("cartCount").textContent =
        count + " items";
}

function changeQuantity(index, value) {
    cartItems[index].quantity += value;

    if (cartItems[index].quantity <= 0) {
        cartItems.splice(index, 1);
    }

    displayCart();
}

function removeItem(index) {
    cartItems.splice(index, 1);
    displayCart();
}

// FOOD IMAGES

const foodImages = {
    "Veg Fried Rice": "images/veg-fried-rice.jpg.jpg",
    "Chicken Biryani": "images/chicken-biryani.jpg.jpg",
    "Masala Dosa": "images/masala-dosa.jpg.jpg",
    "Sandwich": "images/sandwich.jpg.jpg",
    "Fresh Juice": "images/fresh-juice.jpg.jpg"
};

// Display Food Images

document.querySelectorAll(".food-card").forEach(function(card) {

    const addButton = card.querySelector(".addBtn");

    if (!addButton) return;

    const foodName = addButton.dataset.name;
    const imagePath = foodImages[foodName];

    if (imagePath) {

        const img = document.createElement("img");

        img.src = imagePath;
        img.alt = foodName;
        img.className = "food-image";

        card.insertBefore(img, card.firstChild);
    }

});

// Search Food Items

document.getElementById("searchFood").addEventListener("input", function() {
    let search = this.value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(function(card) {
        let name = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = name.includes(search) ? "" : "none";
    });
});

// Place Order

function placeOrder() {
    if (cartItems.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let result = confirm("Do you want to place the order?");

    if (result) {
        let name = customerName || prompt("Enter your name:");

        if (!name || name.trim() === "") {
            return;
        }

        customerName = name.trim();

        let total = document.getElementById("total").textContent;

        alert("Order placed successfully!");

        document.getElementById("orderResult").textContent =
            "Thank you " + customerName +
            "! Your order is successful. Total: ₹" + total;

        cartItems = [];
        displayCart();

    } else {
        document.getElementById("orderResult").textContent =
            "Order Cancelled";
    }
}

// IIFE

(function() {
    console.log("Canteen Application Initialized");
})();

// Window and Document Events

document.addEventListener("DOMContentLoaded", function() {
    console.log("Page is ready");
});

window.addEventListener("resize", function() {
    console.log("Window resized");
});

window.addEventListener("scroll", function() {
    console.log("Page scrolling");
});

displayCart();

//typewriter
const typewriterElement=document.getElementById("typewriter");
if(typewriterElement && typeof Typewriter!=="undefined"){
    const typewriter=new
    Typewriter(typewriterElement,{
        loop:true,
        delay:60,
        deleteSpeed:35
    });
    typewriter
        .typeString("Welcome to RGUKT Canteen!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Order Your Favourite Food!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Fresh Food,Happy Campus!")
        .pauseFor(1500)
        .deleteAll()
        .start();
}

//particle.js
document.addEventListener("DOMContentLoaded",function(){
    if(typeof particlesJS==="undefined"){
        console.error("Particles.js library not loaded!");
        return;
    }
    const particleContainer=document.getElementById("particles-js");
    if(!particleContainer){
        console.error("Particles container not found!");
        return;
    }
})
    particlesJS("particles-js",{

        particles:{
            number:{
                value:80,
                density:{
                    enable:true,
                    value_area:800
                }
            },

            color:{
                value:"#ffffff"
            },

            shape:{
                type:"circle"
            },

            opacity:{
                value:0.7,
                random:true
            },

            size:{
                value:4,
                random:true
            },
            line_linked:{
                enable:true,
                distance:150,
                color:"#00ffff",
                opacity:0.5,
                width:1
            },
            move:{
                enable:true,
                speed:3,
                direction:"none",
                random:false,
                straight:false,
                out_mode:"out",
                bounce:false
            }
        },
        interactivity:{
            detect_on:"canvas",
            events:{
                onhover:{
                    enable:true,
                    mode:"grab"
                },
                onclick:{
                    enable:true,
                    mode:"push"
                },
                resize:true
            },
            modes:{
                grab:{
                    distance:140,
                    line_linked:{
                        opacity:1
                    }
                },
                push:{
                    particles_nb:4
                }
            }
        },
        retina_detect:true
    });

console.log("Particles.js Initialized Successfully!");

//vanilla tilt
if(typeof VanillaTilt!=="undefined"){
    VanillaTilt.init(
        document.querySelectorAll(".food-card[data-tilt]"),
        {
            max:15,
            speed:400,
            glare:true,
            "max-glare":0.3,
            scale:1.05
        }
    );
}
>>>>>>> 3e76d58 (Added typewriter.js,particle.js,vanilla-tilt.js)


