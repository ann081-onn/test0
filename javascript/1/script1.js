document.write("問1<br>");
document.write("ココカラ──────────────<br>");
var a = "★";
for (var i = 0; i < 5; i++
)
document.write(a);
document.write("<br>");
document.write("──────────────ココマデ<br>");

document.write("問2<br>");
document.write("ココカラ──────────────<br>");
var a = "★";
for (var i = 0; i < 2; i++) {
  for (var x = 0; x < 3; x++) {
    document.write(a);
  }
  document.write("<br>");
} S
document.write("──────────────ココマデ<br>");

document.write("問3<br>");
document.write("ココカラ──────────────<br>");
var a = "☆";
for (var i = 0; i < 2; i++) {
  for (var x = 0; x < 5; x++) {
    document.write(a);
  }
  document.write("<br>");
}
document.write("──────────────ココマデ<br>");

document.write("問4<br>");
document.write("ココカラ──────────────<br>");
var a = "★";
for (var i = 0; i < 4; i++) {
  for (var x = 0; x < 5; x++) {
    document.write(a);
  }
  document.write("<br>");
}
document.write("──────────────ココマデ<br>");

document.write("問5<br>");
document.write("ココカラ──────────────<br>");
var a = "★";
for (var i = 0; i < 4; i++) {
  for (var x = 0; x < 3; x++) {
    document.write(a);
  }
  document.write("<br>");
}
document.write("──────────────ココマデ<br>");

document.write("問6<br>");
document.write("ココカラ──────────────<br>");
var a = "★";
var b = "☆";
for (var i = 0; i < 3; i++) {
  for (var x = 0; x < 3; x++) {
    if (x % 2 === 1) {
      document.write(a);
    } else {
      document.write(b);
    }
  }
  document.write("<br>"); 
}
document.write("──────────────ココマデ<br>");

document.write("問7<br>");
document.write("ココカラ──────────────<br>");
var a = "★";
var b = "☆";
for (var i = 0; i < 4; i++) {
  for (var x = 0; x <5; x++) {
    if (x % 2 === 0) {
      document.write(a);
    } else {
      document.write(b);
    }
  }
  document.write("<br>"); 
}
document.write("──────────────ココマデ<br>");

document.write("問8<br>");
document.write("ココカラ──────────────<br>");
var a = "★";
for (var i = 0; i < 5; i++) {
  for (var x = 0; x <= i; x++) {
    document.write(a);
  }
  document.write("<br>");
}
document.write("──────────────ココマデ<br>");
