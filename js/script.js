
// ==================================
// PROJECT CATEGORY FILTERS
// ==================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        // Remove active state from all buttons
        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        // Highlight the selected button
        button.classList.add("active");

        // Display matching projects
        projectCards.forEach(card => {

            const category = card.dataset.category;

            card.hidden = !(
                selectedCategory === "all" ||
                selectedCategory === category
            );

        });

    });

});
