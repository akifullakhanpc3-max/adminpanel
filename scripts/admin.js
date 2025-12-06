// DOM elements
const loginContainer = document.getElementById('container');
const contentContainer = document.getElementById('content');

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem('user');
    if (user) {
        // User is logged in, show content
        loginContainer.style.display = 'none';
        contentContainer.style.display = '';
    } else {
        // User not logged in, show login
        loginContainer.style.display = '';
        contentContainer.style.display = 'none';
    }
});
loading.style.display = 'none';
window.addEventListener('DOMContentLoaded', () => {
    loadCategories();
});

// Login function
async function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const loading = document.getElementById("loading");
    
    if (!username || !password) {
        alert("Please enter both username and password");
        return;
    }
    loading.style.display = '';

    try {
        const res = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (data.success) {

            alert(data.message);
            localStorage.setItem("user", data.user);
            loginContainer.style.display = 'none';
            contentContainer.style.display = '';
            
        } else {
            alert(data.message);
        }
    } catch (err) {
        console.error(err);
        alert("Server error. Please try again later.");
    }finally{
        loading.style.display = 'none';
    }
}closeaddnew()

// Optional: Logout function
function logout() {
    localStorage.removeItem('user');
    loginContainer.style.display = '';
    loading.style.display = 'none';
    contentContainer.style.display = 'none';
}
fetchitems();

async function fetchitems(){
    try{
        const res= await fetch("http://localhost:3000/fooditems");
        const data1= await res.json();
        if(!data1.success) {
            alert("Failed to fetch food items.");
            return;
        }
        let itemhtml=``;
        data1.data.forEach(item=>{
            itemhtml+=`
                <div class="container-box">
                    <div class="item">
                        <img src="${item.fimage}" alt="Owner Image" class="item-image">
                        <h2 class="item-name">${item.fname}</h2>
                        <p class="item-price">Price: ₹ ${item.fprice}</p>
                        <button class="delete button" onclick="deletebutton(${item.id})">delete</button>
                        <button class="delete button" id='edit-button' onclick='openEditItem(${JSON.stringify(item)})'>Edit</button>

                        
                    </div>
                </div>
            `;
        })
        document.getElementById("items").innerHTML=itemhtml;
    }catch(err){
       // console.error(err);
        alert("Failed to fetch owners. Please try again later.");
    }
}

// Delete function
async function deletebutton(id) {
    if (!confirm("Are you sure you want to delete this item?")) return;
    //console.log ("Deleting item with ID:", id);

    try {
        const res = await fetch(`http://localhost:3000/deleteitems`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
         });
        const data = await res.json();

        if (data.success) {
            alert("Item deleted successfully!");
            fetchitems(); // refresh list
        } else {
            alert("Failed to delete item.");
        }
    } catch (err) {
        console.error(err);
        alert("Server error. Please try again.");
    }
}
async function addItem() {
    const fname = document.getElementById('fname').value;
    const fimage = document.getElementById('fimage').value;
    const fprice = document.getElementById('fprice').value;
    const fcategory = document.getElementById('fcategory').value;
    const status = document.getElementById('add-status');

    if (!fname || !fimage || !fprice || !fcategory) {
        alert('Please fill all fields!');
        return;
    }

    try {
        const res = await fetch('http://localhost:3000/fooditems', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fname, fimage, fprice, fcategory })
        });

        const data = await res.json();
        if (data.success) {
            status.textContent = data.message;
            status.style.color = 'green';
            // Clear inputs
            document.getElementById('fname').value = '';
            document.getElementById('fimage').value = '';
            document.getElementById('fprice').value = '';
            document.getElementById('fcategory').value = '';
            fetchitems(); // Refresh items list
        } else {
            status.textContent = data.message || 'Error adding item!';
            status.style.color = 'red';
        }
    } catch (err) {
        console.error(err);
        status.textContent = 'Server error. Please try again.';
        status.style.color = 'red';
    }
}
function openEditItem(item) {
    document.getElementById('edit-id').value = item.id;
    document.getElementById('edit-fname').value = item.fname;
    document.getElementById('edit-fimage').value = item.fimage;
    document.getElementById('edit-fprice').value = item.fprice;
    document.getElementById('edit-fcategory').value = item.fcategory;
    document.getElementById('edit-item-container').style.display = 'flex';
}
function closeitem(containerId) {
    const element = document.getElementById(containerId);
    //console.log("Closing container:", containerId);
    if (element) {
        element.style.display = 'none';
    } else {
        console.warn(`Element with id "${containerId}" not found.`);
    }
}

// Usage
closeitem("edit-item-container");
closeitem('additemcontainer');
closeitem('addcategory');


async function editItem() {
    const id = document.getElementById('edit-id').value;
    const fname = document.getElementById('edit-fname').value;
    const fimage = document.getElementById('edit-fimage').value;
    const fprice = document.getElementById('edit-fprice').value;
    const fcategory = document.getElementById('edit-fcategory').value;
    const status = document.getElementById('edit-status');
    //console.log('Editing item ID:', id);

    if (!fname || !fimage || !fprice || !fcategory) {
        alert('Please fill all fields!');
        return;
    }

    try {
        const res = await fetch(`http://localhost:3000/updateitems`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fname, fimage, fprice, fcategory,id })
        });

        const data = await res.json();
        if (data.success) {
            status.textContent = data.message;
            status.style.color = 'green';
            closeEditItem();
            fetchitems();
        } else {
            status.textContent = data.message || 'Error updating item!';
            status.style.color = 'red';
        }
    } catch (err) {
        console.error(err);
        status.textContent = 'Server error. Please try again.';
        status.style.color = 'red';
    }
}
function closeaddnew() {
    document.getElementById('additemcontainer').style.display='none';

}
async function loadCategories() {
    try {
        const res = await fetch("http://localhost:3000/categories");
        const data = await res.json();
        let html = '';
        if (data.success) {
            const fcategory1 = document.getElementById('fcategory');
            data.data.forEach(category => {
                html += `<option name="category">${category.name}</option>`;
                //console.log(html);
            });
            fcategory1.innerHTML = html;
        } else {
            console.error('Failed to load categories');
        }
    } catch (err) {
        console.error('Error fetching categories', err);
    }
}

// Call this on page load

async function addCategory() {
    const name = document.getElementById('cname').value;
    const image = document.getElementById('cimage').value;

    if (!name || !image) {
        alert('Please fill all fields!');
        return;
    }else if(!image.startsWith('http://') && !image.startsWith('https://'||image.length<1000)){
        alert('url length should be less than 1000 characters or should start with http:// or https://');
        return;
    }

    const res= await fetch("http://localhost:3000/addcategory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, image })
    });
    const result = await res.json();
    //console.log(result);
    if (result.success) {
        alert(result.message);
        document.getElementById('cname').value = '';
        categorylist(); // refresh list
    } else {
        alert(result.message || 'Error adding category!');
    }

}

async function categorylist() {
    const categorylist = document.getElementById('category-list-container');
    const res = await fetch("http://localhost:3000/categories", {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    });
    const result = await res.json();
    if (result.success) {
                
        let htmlforcategorylist='';
        //console.log(result.data);
        result.data.forEach(category => {
            const categorylist= document.getElementById('category-list-container');
            htmlforcategorylist += `
                <div class="category-card">
                        <p>${category.name}</p>
                        <button onclick="deleteCategory('${category.name}')">Delete</button>
                </div>
                `;
        });
        //console.log(htmlforcategorylist);
        categorylist.innerHTML=htmlforcategorylist;
    }else{
        alert("Failed to fetch categories");
    }
}
categorylist();

async function deleteCategory(name) {
    if (!confirm("Are you sure you want to delete this category?")) return;
    //console.log ("Deleting category with name:", name);

    try {
        const res = await fetch(`http://localhost:3000/deletecategory`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name })
         });
        const data = await res.json();

        if (data.success) {
            alert("Category deleted successfully!");
            categorylist(); // refresh list
        } else {
            alert("Failed to delete category.");
        }
    } catch (err) {
        console.error(err);
        alert("Server error. Please try again.");
    }
}

function viewOrders() {
    const items = document.getElementById('items');
    items.style.display = 'none';
    async function fetchOrders() {
        const res = await fetch("http://localhost:3000/orders", {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const data = await res.json();
        data.forEach(el => {
            items.innerHTML += `
                <h3>Order ID: ${el.id}</h3>
                <p>Customer: ${el.customerName}</p>
                <p>Items: ${el.items.map(item => item.fname).join(', ')}</p>
                <p>Total Price: ₹ ${el.totalPrice}</p>
                <p>Status: ${el.status}</p>
            `;
            items.appendChild(orderDiv);
        });
        items.style.display = '';
        
        console.log('dad');
    }
    fetchOrders();
}



