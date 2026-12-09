document.addEventListener("DOMContentLoaded", function () {


    /* CURRENT YEAR */

    const year = document.getElementById("year");

    if (year) {

        year.textContent =
            new Date().getFullYear();

    }



    /* MENU SEARCH */

    const search =
        document.getElementById("menuSearch");

    const cards =
        document.querySelectorAll(".menu-col");

    const noResults =
        document.getElementById("noResults");


    if (search) {

        search.addEventListener("input", function () {

            const searchText =
                search.value.toLowerCase().trim();

            let visibleCards = 0;


            cards.forEach(function (card) {

                const itemName =
                    card.dataset.name.toLowerCase();


                if (itemName.includes(searchText)) {

                    card.classList.remove("d-none");

                    visibleCards++;

                }

                else {

                    card.classList.add("d-none");

                }

            });


            if (noResults) {

                if (visibleCards === 0) {

                    noResults.classList.remove("d-none");

                }

                else {

                    noResults.classList.add("d-none");

                }

            }

        });

    }



    /* ADD BUTTON */

    const addButtons =
        document.querySelectorAll(".add-btn");


    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            const item =
                button.dataset.item;


            const toast =
                document.getElementById("toastMessage");


            if (toast) {

                toast.textContent =
                    item + " added to your order ✓";


                toast.classList.add("show");


                setTimeout(function () {

                    toast.classList.remove("show");

                }, 1800);

            }

        });

    });

});