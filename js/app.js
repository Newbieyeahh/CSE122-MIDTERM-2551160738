var cart = [];

function showCart() {
  var tbody = document.getElementById("cart-body");
  var totalEl = document.getElementById("cart-total");
  var countEl = document.getElementById("cart-count");

  var html = "";
  var totalPrice = 0;
  var totalQty = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var subTotal = item.price * item.qty;
    totalPrice = totalPrice + subTotal;
    totalQty = totalQty + item.qty;

    html = html + "<tr>";
    html = html + "<td>" + item.name + "</td>";
    html = html + "<td>" + item.price + " đ</td>";
    html = html + "<td>";
    html = html + '<button type="button" onclick="minus(' + i + ')">-</button> ';
    html = html + "<span>" + item.qty + "</span> ";
    html = html + '<button type="button" onclick="plus(' + i + ')">+</button>';
    html = html + "</td>";
    html = html + "<td>" + subTotal + " đ</td>";
    html = html + '<td><button type="button" onclick="del(' + i + ')">Xóa</button></td>';
    html = html + "</tr>";
  }

  tbody.innerHTML = html;
  totalEl.innerText = totalPrice + " đ";
  countEl.innerText = totalQty;
}

function plus(i) {
  cart[i].qty = cart[i].qty + 1;
  showCart();
}

function minus(i) {
  if (cart[i].qty > 1) {
    cart[i].qty = cart[i].qty - 1;
    showCart();
  }
}

function del(i) {
  cart.splice(i, 1);
  showCart();
}

var cards = document.getElementsByClassName("product-card");
for (var i = 0; i < cards.length; i++) {
  (function (index) {
    var btn = cards[index].getElementsByTagName("button")[0];
    btn.onclick = function () {
      var name = cards[index].getElementsByTagName("h3")[0].innerText;
      var priceText = cards[index].getElementsByClassName("product-price")[0].innerText;
      var price = Number(priceText.replace(".", "").replace(" đ", ""));

      var found = false;
      for (var j = 0; j < cart.length; j++) {
        if (cart[j].name == name) {
          cart[j].qty = cart[j].qty + 1;
          found = true;
          break;
        }
      }

      if (found == false) {
        cart.push({
          name: name,
          price: price,
          qty: 1,
        });
      }

      showCart();
    };
  })(i);
}

document.getElementById("clear-cart").onclick = function () {
  cart = [];
  showCart();
};

showCart();
