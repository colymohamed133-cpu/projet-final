// script.js

let panier = [];
let total = 0;

// Ajouter produit
function ajouter(nom, prix){

panier.push({
nom: nom,
prix: prix
});

total += prix;

afficherPanier();

}

// Afficher panier
function afficherPanier(){

let liste = document.getElementById("liste");
liste.innerHTML = "";

for(let i = 0; i < panier.length; i++){

liste.innerHTML += `
<li>
${panier[i].nom} - ${panier[i].prix} €
<button onclick="retirer(${i})" class="btn btn-danger btn-sm">X</button>
</li>
`;

}

document.getElementById("total").innerHTML = total;

}

// Retirer produit
function retirer(index){

total -= panier[index].prix;

panier.splice(index,1);

afficherPanier();

}

// Vider panier
function vider(){

panier = [];
total = 0;

afficherPanier();

}

// Message clic produit
let produits = document.querySelectorAll(".card");

for(let i = 0; i < produits.length; i++){

produits[i].addEventListener("click", function(){

console.log("Produit sélectionné");

});

}