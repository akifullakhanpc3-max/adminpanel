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