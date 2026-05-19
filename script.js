document.addEventListener("DOMContentLoaded", function () {
  let menuItems = JSON.parse(localStorage.getItem("menuItems")) || [];
  let editIndex = null;

  const itemInput = document.getElementById("itemInput");
  const quantityInput = document.getElementById("quantityInput");
  const priceInput = document.getElementById("priceInput");
  const addBtn = document.getElementById("addBtn");
  const clearBtn = document.getElementById("clearBtn");
  const menuList = document.getElementById("menuList");

  displayMenu();

  addBtn.addEventListener("click", function () {
    const itemName = itemInput.value.trim();
    const itemQuantity = quantityInput.value.trim();
    const itemPrice = priceInput.value.trim();

    if (itemName === "" || itemQuantity === "" || itemPrice === "") {
      alert("Please enter item name, quantity, and price");
      return;
    }

    if (editIndex === null) {
      menuItems.push({
        name: itemName,
        quantity: itemQuantity,
        price: itemPrice
      });
    } else {
      menuItems[editIndex] = {
        name: itemName,
        quantity: itemQuantity,
        price: itemPrice
      };

      editIndex = null;
      addBtn.textContent = "Add Item";
    }

    saveToLocalStorage();

    itemInput.value = "";
    quantityInput.value = "";
    priceInput.value = "";

    displayMenu();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      menuItems = [];
      editIndex = null;
      addBtn.textContent = "Add Item";
      saveToLocalStorage();
      displayMenu();
    });
  }

  function displayMenu() {
    menuList.innerHTML = "";

    menuItems.forEach(function (item, index) {
      const li = document.createElement("li");

      li.innerHTML = `
        <span>${item.name} | Qty: ${item.quantity} | ₹${item.price}</span>
        <div>
          <button class="editBtn">Edit</button>
          <button class="removeBtn">Remove</button>
        </div>
      `;

      const editBtn = li.querySelector(".editBtn");
      const removeBtn = li.querySelector(".removeBtn");

      editBtn.addEventListener("click", function () {
        itemInput.value = item.name;
        quantityInput.value = item.quantity;
        priceInput.value = item.price;

        editIndex = index;
        addBtn.textContent = "Update Item";
      });

      removeBtn.addEventListener("click", function () {
        menuItems.splice(index, 1);
        saveToLocalStorage();
        displayMenu();
      });

      menuList.appendChild(li);
    });
  }

  function saveToLocalStorage() {
    localStorage.setItem("menuItems", JSON.stringify(menuItems));
  }
});