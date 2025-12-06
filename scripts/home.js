//import { productList } from "../data/product.js";

async function category(){
    const res = await fetch("http://localhost:3000/category", {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    });
    const data = await res.json();
    if(data.success){
        console.log(data.data);
        const categoryContainer = document.getElementById("category");
        categoryContainer.innerHTML='';
        let html="";
        data.data.forEach((item) => {
            html+= `
            <div class="category-item">
        <a href="#${item.name}">
          <img src="${item.image}" alt="" />
          <p>${item.name}</p>
        </a>
      </div>`
        });
        categoryContainer.innerHTML=html;
    }
    else
    {
        console.log("Failed to fetch categories");
    }
}
category();
async function fetchFoodItems() {
    const res = await fetch("http://localhost:3000/fooditems", {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    });
    const data = await res.json();

    if (data.success) {
        const foodItemsContainer = document.getElementById("products-container");
        let html = '';

        // ✅ Group items by category
        const grouped = {};
        data.data.forEach(item => {
            if (!grouped[item.fcategory]) {
                grouped[item.fcategory] = [];
            }
            grouped[item.fcategory].push(item);
        });
        console.log(grouped);

        // ✅ Build HTML grouped by category
        for (const category in grouped) {
            html += `
            <div class="category-section" id="${category}">
                <h2 class="category-title">${category}</h2>
                <div class="category-items">
            `;

            grouped[category].forEach(item => {
                html += `
                    <div class="product-card">
                        <img src="${item.fimage}" alt="${item.fname}" />
                        <h3>${item.fname}</h3>
                        <p>Price: $${item.fprice}</p>
                    </div>
                `;
                console.log(item,category);
            });

            html += `</div></div>`; // close category-items and category-section
        }

        foodItemsContainer.innerHTML = html;
    }
}

fetchFoodItems();
