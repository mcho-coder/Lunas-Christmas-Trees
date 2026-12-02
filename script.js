function calculate() {
    let price= Number (document.getElementById("tree").value);
    let quantity= Number (document.getElementById("quantity").value);

    if (quantity>0){
        let total= price * quantity;
        document.getElementById("result").innerHTML = "Your total is $" + total;
    }

    else{
        document.getElementById("result").innerHTML= "Please enter a valid quantity.";
    }
}
