axios.get("https://api.everrest.educata.dev/shop/products/all?page_size=30").then(function (response) {
    response.data.products.forEach(function (item) {

        var col = document.createElement("div");
        col.className = "col-md-4 col-12";

        var card = document.createElement("div");
        card.className = "card border bg-white mb-2 overflow-hidden myCard";

        var cardBody = document.createElement("div");
        cardBody.className = "card-body";

        var image = document.createElement("img");
        image.src = item.thumbnail;
        image.setAttribute("width", "100%");
        image.setAttribute("height", "250px");

        var h4 = document.createElement("a");
        h4.textContent = item.brand;
        h4.classList = "h4 text-decoration-none brand-name";
        h4.href = "product.html?id=" + item._id;

        var description = document.createElement("p");
        description.setAttribute("font-size", "16px")
        description.textContent = item.description;

        var price = document.createElement("p");
        price.innerHTML = "Price: $" + item.price.current + "<br>" + "<del class='text-muted'>$" + item.price.beforeDiscount + "</del>";
        var ratingText = document.createElement("span");
        ratingText.textContent = "Rating";

        var rating = document.createElement("span");
        rating.className = "rating";
        rating.textContent = item.rating;

        var cardFooter = document.createElement("div");
        cardFooter.className = "card-footer";
        cardFooter.setAttribute("height", "150px")

        var btn = document.createElement("button");
        btn.setAttribute("id", "addcart");
        btn.className = "btn  main-btn";
        btn.setAttribute("data-id", item._id);
        btn.textContent = "Add to cart";

        btn.addEventListener("click", function () {
            const productId = this.getAttribute("data-id");
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                return;
            }

            function addToCart(productId, quantity = 1) {
                axios.patch(
                    "https://api.everrest.educata.dev/shop/cart/product",
                    { id: productId, quantity: quantity },
                    { headers: { Authorization: "Bearer " + token } }
                ).then(function () {
                    alert("Product added to cart!");
                    window.location.replace("cart.html");

                }).catch(function (error) {
                    console.log("PATCH error:", error.response?.data || error.message);

                    // თუ error-ში წერია "use patch endpoint" — მაშინ POST-ს არ ვცდით
                    if (!error.response?.data?.error?.toLowerCase().includes("use patch")) {
                        axios.post(
                        "https://api.everrest.educata.dev/shop/cart/product",
                        { id: productId, quantity: quantity },
                        { headers: { Authorization: "Bearer " + token } }
                        ).then(function () {
                            alert("Cart created and product added!");
                        }).catch(function (postError) {
                            console.log("POST error:", postError.response?.data || postError.message);
                            const message = postError.response?.data?.error || "Something went wrong.";
                            alert("Failed to add to cart: " + message);
                        });
                    }
                });
            }

            addToCart(productId);
        });

        cardFooter.appendChild(btn);
        cardFooter.appendChild(price);
        cardFooter.appendChild(ratingText);
        cardFooter.appendChild(rating);
        cardBody.appendChild(image);
        cardBody.appendChild(h4);
        cardBody.appendChild(description);
        card.appendChild(cardBody);
        card.appendChild(cardFooter);
        col.appendChild(card);

        document.getElementById("row").appendChild(col);
    })

}).catch(function (error) {
    console.log(error);
});

function search(event) {
    event.preventDefault();
    document.getElementById("row").innerHTML = "";

    var keyword = document.getElementById("nav-input");

    axios.get("https://api.everrest.educata.dev/shop/products/search?keywords=" + keyword.value).then(function (response) {
        response.data.products.forEach(function (item) {
            var col = document.createElement("div");
            col.className = "col-md-5 col-12";

            var card = document.createElement("div");
            card.className = "card border bg-white mb-2 overflow-hidden myCard";

            var cardBody = document.createElement("div");
            cardBody.className = "card-body";
            cardBody.setAttribute("width", "100%");

            var image = document.createElement("img");
            image.src = item.thumbnail;
            image.setAttribute("width", "100%");
            image.setAttribute("height", "280px");

            var h4 = document.createElement("a");
            h4.textContent = item.brand;
            h4.classList = "h4 text-decoration-none";
            h4.href = "product.html?id=" + item._id;

            var description = document.createElement("p");
            description.textContent = item.description;

            var price = document.createElement("p");
            price.innerHTML = "Price: $" + item.price.current + " &nbsp;&nbsp;<del class='text-muted'>$" + item.price.beforeDiscount + "</del>";
            var ratingText = document.createElement("span");
            ratingText.textContent = "Rating";

            var rating = document.createElement("span");
            rating.className = "rating";
            rating.textContent = item.rating;

            var cardFooter = document.createElement("div");
            cardFooter.className = "card-footer";

            var btn = document.createElement("button");
            btn.className = "btn main-btn";
            btn.setAttribute("width", "25px")
            btn.setAttribute("id", "addcart");
            btn.setAttribute("data-id", item._id);
            btn.textContent = "Add to cart";

            var ids = [];

            btn.addEventListener("click", function () {
                const productId = this.getAttribute("data-id");
                const token = window.localStorage.getItem("token");

                function addToCart(productId, quantity = 1) {
                    axios.patch(
                        "https://api.everrest.educata.dev/shop/cart/product",
                        { id: productId, quantity: quantity },
                        { headers: { Authorization: "Bearer " + token } }
                    ).then(function () {
                        alert("Product added to cart!");
                        window.location.replace("cart.html");

                    }).catch(function (error) {
                        console.log("PATCH error:", error.response?.data || error.message);

                        // თუ error-ში წერია "use patch endpoint" — მაშინ POST-ს არ ვცდით
                        if (!error.response?.data?.error?.toLowerCase().includes("use patch")) {
                            axios.post(
                                "https://api.everrest.educata.dev/shop/cart/product",
                                { id: productId, quantity: quantity },
                                { headers: { Authorization: "Bearer " + token } }
                            ).then(function () {
                                alert("Cart created and product added!");
                            }).catch(function (postError) {
                                console.log("POST error:", postError.response?.data || postError.message);
                                const message = postError.response?.data?.error || "Something went wrong.";
                                alert("Failed to add to cart: " + message);
                            });
                        }
                    });
                }
                // რეალურად ვიძახებთ ფუნქციას
                addToCart(productId);

            });

            cardFooter.appendChild(btn);
            cardFooter.appendChild(price);
            cardFooter.appendChild(ratingText);
            cardFooter.appendChild(rating);
            cardBody.appendChild(image);
            cardBody.appendChild(h4);
            cardBody.appendChild(description);
            card.appendChild(cardBody);
            card.appendChild(cardFooter);
            col.appendChild(card);

            document.getElementById("row").appendChild(col);
        })
    }).catch(function (error) {
        console.log(error);
    });
}

function select(event) {
    event.preventDefault();
    document.getElementById("row").innerHTML = "";

    var category = document.getElementById("Category").value;
    var brand = document.getElementById("Brand").value;
    var price = document.getElementById("price").value;

    var apiURL = `https://api.everrest.educata.dev/shop/products/search?category_id=${category}&brand=${brand}&price_max=${price}`;

    axios.get(apiURL).then(function (response) {
        response.data.products.forEach(function (item) {
            var col = document.createElement("div");
            col.className = "col-md-4 col-12";

            var card = document.createElement("div");
            card.className = "card border bg-white mb-2 overflow-hidden myCard";
            card.setAttribute("height", "650px")

            var cardBody = document.createElement("div");
            cardBody.className = "card-body";
            cardBody.setAttribute("width", "100%");


            var image = document.createElement("img");
            image.src = item.thumbnail;
            image.setAttribute("width", "100%");
            image.setAttribute("height", "280px");

            var h4 = document.createElement("a");
            h4.textContent = item.brand;
            h4.classList = "h4 text-decoration-none";
            h4.href = "product.html?id=" + item._id;

            var description = document.createElement("p");
            description.textContent = item.description;

            var price = document.createElement("p");
            price.innerHTML = "Price: $" + item.price.current + "&nbsp;&nbsp;<del class='text-muted'>$" + item.price.beforeDiscount + "</del>";
            var ratingText = document.createElement("span");
            ratingText.textContent = "Rating";

            var rating = document.createElement("span");
            rating.className = "rating";
            rating.textContent = item.rating;

            var cardFooter = document.createElement("div");
            cardFooter.className = "card-footer";

            var btn = document.createElement("button");
            btn.setAttribute("id", "addcart");
            btn.className = "btn main-btn";
            btn.setAttribute("data-id", item._id);
            btn.textContent = "Add to cart";

            btn.addEventListener("click", function () {
                const productId = this.getAttribute("data-id");
                const token = window.localStorage.getItem("token");
                    
                function addToCart(productId, quantity = 1) {
                    axios.patch(
                        "https://api.everrest.educata.dev/shop/cart/product",
                        { id: productId, quantity: quantity },
                        { headers: { Authorization: "Bearer " + token } }
                    ).then(function () {
                        alert("Product added to cart!");
                        window.location.replace("cart.html");

                    }).catch(function (error) {
                        console.log("PATCH error:", error.response?.data || error.message);

                        // თუ error-ში წერია "use patch endpoint" — მაშინ POST-ს არ ვცდით
                        if (!error.response?.data?.error?.toLowerCase().includes("use patch")) {
                            axios.post(
                                "https://api.everrest.educata.dev/shop/cart/product",
                                { id: productId, quantity: quantity },
                                { headers: { Authorization: "Bearer " + token } }
                            ).then(function () {
                                alert("Cart created and product added!");
                            }).catch(function (postError) {
                                console.log("POST error:", postError.response?.data || postError.message);
                                const message = postError.response?.data?.error || "Something went wrong.";
                                alert("Failed to add to cart: " + message);
                            });
                        }
                    });
                }

                // რეალურად ვიძახებთ ფუნქციას
                addToCart(productId);
            });

            cardFooter.appendChild(btn);
            cardFooter.appendChild(price);
            cardFooter.appendChild(ratingText);
            cardFooter.appendChild(rating);
            cardBody.appendChild(image);
            cardBody.appendChild(h4);
            cardBody.appendChild(description);
            card.appendChild(cardBody);
            card.appendChild(cardFooter);
            col.appendChild(card);

            document.getElementById("row").appendChild(col);
        })
    }).catch(function (error) {
        console.log(error);
    });
}

function setValue() {
    var range = document.getElementById("price");
    document.getElementById("rangeValue").textContent = "$" + range.value;
}

function logout() {
    window.localStorage.clear();
    window.location.href = "Login.html";
}

window.onload = function () {
    var token = window.localStorage.getItem("token");

    if (token == null) {
        document.getElementsByClassName("logout")[0].style.display = "none";
    } else {
        document.getElementsByClassName("logout")[0].style.display = "block";
        document.getElementById("login").style.display = "none";
    }
}