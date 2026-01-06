let pul = +prompt("Pulingizni tiqing");

let tanlov = +prompt(
    "Mahsulot raqamini kiriting"

);

let narx;

if (tanlov === 1) {
    narx = 5000;
} else if (tanlov === 2) {
    narx = 15000;
} else if (tanlov === 3) {
    narx = 75000;
} else if (tanlov === 4) {
    narx = 25000;
}
else {
    alert("Noto‘g‘ri tanlov");
}

// pulni tekshirish
if (narx !== undefined) {
    if (pul >= narx) {
        alert(
            "Mahsulotingizni oldingiz ✅\n" +
            "Qaytim: " + (pul - narx) + " so'm"
        );
    } else {
        alert(
            "Pul yetarli emas ❌\n" +
            (narx - pul) + " so'm yetmayapti"
        );
    }
}
