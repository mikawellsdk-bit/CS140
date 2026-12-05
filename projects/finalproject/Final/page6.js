
// Get the form and its elements
const reviewForm = document.querySelector("form");
const bakerySelect = document.getElementById("bakery");
const otherBakery = document.getElementById("other-bakery");
const review = document.getElementById("review");

// Only require the other bakery name if "Another bakery" is selected
bakerySelect.addEventListener("change", function () {
    if (bakerySelect.value === "other") {
        otherBakery.required = true;
    } else {
        otherBakery.required = false;
        otherBakery.value = "";
    }
});

// Handle form submission
reviewForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Check that a bakery has been selected
    if (bakerySelect.value === "") {
        alert("Please choose a bakery.");
        return;
    }

    // Check that another bakery has a name
    if (bakerySelect.value === "other" &&
        otherBakery.value.trim() === "") {
        alert("Please enter the name of the bakery.");
        otherBakery.focus();
        return;
    }

    // Check that the review is at least 10 characters
    if (review.value.trim().length < 10) {
        alert("Please write a review with at least 10 characters.");
        review.focus();
        return;
    }

    // Display a thank-you message
    alert("Thank you for sharing your bakery review!");

    // Clear the form
    reviewForm.reset();

    // Reset the other bakery field
    otherBakery.required = false;
});
