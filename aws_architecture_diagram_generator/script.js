function calc(){
let base=parseFloat(document.getElementById('a').value)||0;
let factor=parseFloat(document.getElementById('b').value)||0;
let users=parseFloat(document.getElementById('c').value)||0;

let total = base * (1 + factor) + users * 0.5;

let level = total < 100 ? "Low cost ✅" :
            total < 1000 ? "Moderate cost ⚖️" :
            "High cost ⚠️";

let insights = "";
if(factor > 2) insights += "High usage growth.<br>";
if(users > 1000) insights += "High scale system.<br>";
if(base > 500) insights += "High base infrastructure.<br>";

document.getElementById('result').innerHTML =
"Estimated Cost: $" + total.toFixed(2) + "<br><br>" +
level + "<br><br>" + insights;
}
