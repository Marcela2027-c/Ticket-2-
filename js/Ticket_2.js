function withdrawalValid(){
    let balance = Number(document.getElementById("balance").value);
    let withdrawAmount = Number(document.getElementById("withdrawal").value);

    let status = " "


    if(balance < 0){
        status = "Bloked";
        document.getElementById("withdrawalValid").textContent = status;
    }else if (withdrawAmount > balance){
        status = "Denied";
        document.getElementById("withdrawalValid").textContent = status;
    }else{
        status = "Approved";
        document.getElementById("withdrawalValid").textContent = status;
    }
}