var the_fucking_score = BigInt(0);

var phones = BigInt(0);
var Techzasters = BigInt(0);
var Mods = BigInt(0);
var Unbricked = BigInt(0);
var Romdown = BigInt(0);

var hasSDCard = 0;
var hasTWRP = 0;
var hasROMs = 0;
var hasFasInt = 0;
var hasPhonePar = 0;

var costSD = BigInt("2500");
var costTWRP = BigInt("10500");
var costROMs = BigInt("125500");
var costFasInt = BigInt("2255000");
var costPhonePar = BigInt("3556410");

the_fucking_score = localStorage.getItem("scr") ? BigInt(localStorage.getItem("scr")) : 0n;
phones            = localStorage.getItem("phn") ? BigInt(localStorage.getItem("phn")) : 0n;
Techzasters       = localStorage.getItem("cz")  ? BigInt(localStorage.getItem("cz"))  : 0n;
Mods              = localStorage.getItem("mods")? BigInt(localStorage.getItem("mods")) : 0n;
Unbricked         = localStorage.getItem("unb") ? BigInt(localStorage.getItem("unb")) : 0n;
Romdown           = localStorage.getItem("rd")  ? BigInt(localStorage.getItem("rd"))  : 0n;

var evilbinarynum = localStorage.getItem("upg") ? BigInt(localStorage.getItem("upg")) : 0n;

hasSDCard   = Number((evilbinarynum >> 4n) & 1n);
hasTWRP     = Number((evilbinarynum >> 3n) & 1n);
hasROMs     = Number((evilbinarynum >> 2n) & 1n);
hasFasInt   = Number((evilbinarynum >> 1n) & 1n);
hasPhonePar = Number(evilbinarynum & 1n);

(function loop() {
  setTimeout(() => {
    // Encoding from fuckyou to string
	var evilbinarynum = (BigInt(hasSDCard) << 4n) | 
                        (BigInt(hasTWRP)   << 3n) | 
                        (BigInt(hasROMs)   << 2n) | 
                        (BigInt(hasFasInt) << 1n) | 
                        BigInt(hasPhonePar);

    // 2. Save all BigInt game variables into localStorage
    localStorage.setItem("scr", the_fucking_score.toString());
    localStorage.setItem("phn", phones.toString());
    localStorage.setItem("cz", Techzasters.toString());
    localStorage.setItem("mods", Mods.toString());
    localStorage.setItem("unb", Unbricked.toString());
    localStorage.setItem("rd", Romdown.toString());
    localStorage.setItem("upg", evilbinarynum.toString());

    loop();
  }, 3000);
})();
(function ClickZaster() {
  setTimeout(() => {
    the_fucking_score += BigInt(Techzasters + (BigInt(5) * Mods + Unbricked * Romdown));
	changetextzasterNOW();
    ClickZaster();
  }, 750);
})();
//incrise the fucking score Zaster01
function changetextzasterNOW() {
	document.getElementById("score").innerHTML = the_fucking_score;
	document.getElementById("shopp1item").innerHTML = "Buy a Phone: " + phones + " (Cost: " + formatBigInt(f) + ")";
	document.getElementById("shopp2item").innerHTML = "Hire Techclickers: " + Techzasters + " (Cost: " + formatBigInt(f2) + ")";
	document.getElementById("shopp3item").innerHTML = "Mod a Phone: " + Mods + " (Cost: " + formatBigInt(f3) + ")";
	document.getElementById("shopp4item").innerHTML = "Unbrick a Phone: " + Unbricked + " (Cost: " + formatBigInt(f4) + ")";
	document.getElementById("shopp5item").innerHTML = "Download a Rom: " + Romdown + " (Cost: " + formatBigInt(f5) + ")";
}
calcrice();
changetextzasterNOW();
function nya() {
//do/cument.getElementById("wonderwhothisguyishey?").addEventListener('click', function() {
	
	the_fucking_score = the_fucking_score + BigInt(1) + (phones * (Romdown + BigInt(1))) * ((Mods + Unbricked)+ BigInt(1));
	changetextzasterNOW();
//});
}
document.getElementById("set1").addEventListener('click', function() {
	var a = document.getElementById("settings_page_2");
	if (a != null) {
		a.style.display = "table";
	}
	var a = document.getElementById("settings_page_1");
	if (a != null) {
		a.style.display = "none";
	}
	var a = document.getElementById("evilcolse");
	if (a != null) {
		a.style.display = "none";
	}
});
document.getElementById("EVILEXITMUHAHAHHAA").addEventListener('click', function() {
	var a = document.getElementById("settings_page_2");
	if (a != null) {
		a.style.display = "none";
	}
	var a = document.getElementById("settings_page_1");
	if (a != null) {
		a.style.display = "table";
	}
	var a = document.getElementById("evilcolse");
	if (a != null) {
		a.style.display = "block";
	}
});

//Close and open shop Zaster02
function CloseShop() {
	var a = document.getElementById("shop");
	if (a != null) {
		a.style.display = "none";
	}
}
function OpenShop() {
	var a = document.getElementById("shop");
	if (a != null) {
		a.style.display = "table";
	}
}

//Close and open settings Zaster03
function CloseSet() {
	var a = document.getElementById("set");
	if (a != null) {
		a.style.display = "none";
	}
}
function OpenSet() {
	var a = document.getElementById("set");
	if (a != null) {
		a.style.display = "table";
	}
}

//Format BigInt Zaster04
function formatBigInt(value) {
	var s = String(value);
	var len = s.length;

	if (len <= 3) {
		return s;
	} else if (len <= 6) {
		return s.substring(0, len - 3) + "." + s.substring(len - 3, len - 2) + "K";
	} else if (len <= 9) {
		return s.substring(0, len - 6) + "." + s.substring(len - 6, len - 5) + "M";
	} else if (len <= 12) {
		return s.substring(0, len - 9) + "." + s.substring(len - 9, len - 8) + "B";
	} else if (len <= 15) {
		return s.substring(0, len - 12) + "." + s.substring(len - 12, len - 11) + "T";
	} else if (len <= 18) {
		return s.substring(0, len - 15) + "." + s.substring(len - 15, len - 14) + "Qa";
	} else if (len <= 21) {
		return s.substring(0, len - 18) + "." + s.substring(len - 18, len - 17) + "Qi";
	} else if (len <= 24) {
		return s.substring(0, len - 21) + "." + s.substring(len - 21, len - 20) + "Sx";
	} else if (len <= 27) {
		return s.substring(0, len - 24) + "." + s.substring(len - 24, len - 23) + "Sp";
	} else if (len <= 30) {
		return s.substring(0, len - 27) + "." + s.substring(len - 27, len - 26) + "Oc";
	} else if (len <= 33) {
		return s.substring(0, len - 30) + "." + s.substring(len - 30, len - 29) + "No";
	} else {
		return s.substring(0, len - 33) + "." + s.substring(len - 33, len - 32) + "Dc";
	}
}

//shop shit Zaster05
var f;
var f2;
var f3;
var f4;
var f5;
function calcrice() {
	f = (phones + BigInt(1)) * BigInt(15) / BigInt(10) * BigInt(10);
	f2 = (Techzasters + BigInt(1)) * BigInt(200);
	f3 = ((Mods + BigInt(1)) * BigInt(35)) / BigInt(10) * BigInt(500);
	f4 = (Unbricked + BigInt(1)) * (BigInt(387)) / (BigInt(10)) * (BigInt(10000));
	f5 = (Romdown + BigInt(1)) * (BigInt(1000)) * (BigInt(35000));
}

function BuyPhone() {
	calcrice();
	if (the_fucking_score >= BigInt(f)) {
		the_fucking_score = the_fucking_score - f;
		phones = phones + BigInt(1);
		calcrice();
		changetextzasterNOW();
		
	}
}
function BuyTC() {
	calcrice();
	if (the_fucking_score >= BigInt(f2)) {
		the_fucking_score = the_fucking_score - f2;
		Techzasters = Techzasters + BigInt(1);
		calcrice();
		changetextzasterNOW();
	}
}
function BuyMod() {
	calcrice();
	if (the_fucking_score >= BigInt(f3)) {
		the_fucking_score = the_fucking_score - f3;
		Mods = Mods + BigInt(1);
		calcrice();
		changetextzasterNOW();
	}
}
function Unbrick() {
	calcrice();
	if (the_fucking_score >= BigInt(f4)) {
		the_fucking_score = the_fucking_score - f4;
		Unbricked = Unbricked + BigInt(1);
		calcrice();
		changetextzasterNOW();
	}
}
function BuyRomdown() {
	calcrice();
	if (the_fucking_score >= BigInt(f5)) {
		the_fucking_score = the_fucking_score - f5;
		Romdown = Romdown + BigInt(1);
		calcrice();
		changetextzasterNOW();
	}
}