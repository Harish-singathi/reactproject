let watches = [
    {
        name: "Rolex",
        id: 101,
        price: 550000,
        discount: "10%",
        model: "Submariner"
    },
    {
        name: "Titan",
        id: 102,
        price: 12000,
        discount: "15%",
        model: "Neo"
    },
    {
        name: "Casio",
        id: 103,
        price: 5000,
        discount: "20%",
        model: "G-Shock"
    },
    {
        name: "Fastrack",
        id: 104,
        price: 3500,
        discount: "25%",
        model: "Reflex"
    },
    {
        name: "Apple",
        id: 105,
        price: 45000,
        discount: "5%",
        model: "Series 10"
    }
];

watches.forEach(function(watch, index) {

    document.getElementById("name" + (index + 1)).innerHTML = "Name : " + watch.name;

    document.getElementById("id" + (index + 1)).innerHTML = "ID : " + watch.id;

    document.getElementById("price" + (index + 1)).innerHTML = "Price : ₹" + watch.price;

    document.getElementById("discount" + (index + 1)).innerHTML = "Discount : " + watch.discount;

    document.getElementById("model" + (index + 1)).innerHTML = "Model : " + watch.model;

});