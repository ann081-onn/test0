document.write("問1<br>")
function menseki(hankei,enshuuritu){
  return "面積は"+hankei*hankei*enshuuritu+"㎠です。";
}
document.write(menseki(5,3.14));
document.write("<br>")
document.write(menseki(7,3.14));
document.write("<br>")
document.write(menseki(10,3.14));
document.write("<br>")

document.write("問2<br>");
function groupPrice(adult, child){
  return (adult * 500) + (child * 200); 
}

document.write("Aグループの合計金額は " + groupPrice(2, 4) + "円です。<br>");
document.write("Bグループの合計金額は " + groupPrice(1, 5) + "円です。<br>");
document.write("Cグループの合計金額は " + groupPrice(3, 7) + "円です。<br>");
