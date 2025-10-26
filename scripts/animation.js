const addnewcontainer = document.getElementById("additemcontainer");
console.log(addnewcontainer);

addnewcontainer.addEventListener("click", () => {
    console.log("Clicked");

    // Set transition if not already set in CSS
    addnewcontainer.style.transition = 'all 0.3s ease-in-out';

    // Example: toggle a scale transform
    if (!addnewcontainer.classList.contains('active')) {
        addnewcontainer.style.transform = 'scale(1.1)';
        addnewcontainer.classList.add('active');
    } else {
        addnewcontainer.style.transform = 'scale(1)';
        addnewcontainer.classList.remove('active');
    }
});
