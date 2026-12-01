function resetCalculator() {
    document.getElementById("employees").value = "";
    document.getElementById("time").value = "";
    document.getElementById("ammount").value = "";

    document.getElementById("res1").innerText = "0";
    document.getElementById("res2").innerText = "0";
    document.getElementById("addwords").innerText = "";
}


        function calctip(){
            let a = Number(document.getElementById("employees").value);
            let b = Number(document.getElementById("time").value);
            let c = Number(document.getElementById("ammount").value);
            let d = 1;
            document.getElementById("res1").innerText=c*b*d;
            // document.getElementById("addwords").innerText="(only if the employees works 24 hours in a day)";
        }
        function calctip2(){
            let a = Number(document.getElementById("employees").value);
            let b = Number(document.getElementById("time").value);
            let c = Number(document.getElementById("ammount").value);
            let d = 1;
            document.getElementById("res2").innerText=c*a*b;

        }

        function resetCalculator() {
    // Clear input fields
    document.getElementById("employees").value = "";
    document.getElementById("time").value = "";
    document.getElementById("ammount").value = "";

    // Reset calculated results
    document.getElementById("res1").innerText = "0";
    document.getElementById("res2").innerText = "0";

    // Clear additional text
    document.getElementById("addwords").innerText = "";
}