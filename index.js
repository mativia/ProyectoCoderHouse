const btnCart = document.querySelector('.container-cart-icon');
const containerCartProducts = document.querySelector(
	'.container-cart-products'
);

btnCart.addEventListener('click', () => {
	containerCartProducts.classList.toggle('hidden-cart');
});

/* ========================= */
const cartInfo = document.querySelector('.cart-product');
const rowProduct = document.querySelector('.row-product');

// Lista de todos los contenedores de productos
const productsList = document.querySelector('.container-items');

// Variable de arreglos de Productos
let allProducts = [];
// Verificar si hay productos guardados en localStorage
const savedCart = localStorage.getItem('carrito');
if (savedCart) {
    allProducts = JSON.parse(savedCart);
} 


const valorTotal = document.querySelector('.total-pagar');

const countProducts = document.querySelector('#contador-productos');

const cartEmpty = document.querySelector('.cart-empty');
const cartTotal = document.querySelector('.cart-total');

productsList.addEventListener('click', e => {
	if (e.target.classList.contains('btn-add-cart')) {
		const product = e.target.parentElement;

		const infoProduct = {
			quantity: 1,
			title: product.querySelector('h2').textContent,
			price: product.querySelector('p').textContent,
		};

		const exits = allProducts.some(
			product => product.title === infoProduct.title
		);

		if (exits) {
			const products = allProducts.map(product => {
				if (product.title === infoProduct.title) {
					product.quantity++;
					return product;
				} else {
					return product;
				}
			});
			allProducts = [...products];
		} else {
			allProducts = [...allProducts, infoProduct];
		}
        
		showHTML();
	}
});

rowProduct.addEventListener('click', e => {
	if (e.target.classList.contains('icon-close')) {
		const product = e.target.parentElement;
		const title = product.querySelector('p').textContent;

		allProducts = allProducts.filter(
			product => product.title !== title
		);


		showHTML();
	}
});

// Funcion para mostrar  HTML
const showHTML = () => {
	if (!allProducts.length) {
		cartEmpty.classList.remove('hidden');
		rowProduct.classList.add('hidden');
		cartTotal.classList.add('hidden');
	} else {
		cartEmpty.classList.add('hidden');
		rowProduct.classList.remove('hidden');
		cartTotal.classList.remove('hidden');
	}

	// Limpiar HTML
	rowProduct.innerHTML = '';

	let total = 0;
	let totalOfProducts = 0;
	
	allProducts.forEach(product => {
		const containerProduct = document.createElement('div');
		containerProduct.classList.add('cart-product');

		containerProduct.innerHTML = `
            <div class="info-cart-product">
                <span class="cantidad-producto-carrito">${product.quantity}</span>
                <p class="titulo-producto-carrito">${product.title}</p>
                <span class="precio-producto-carrito">${product.price}</span>
            </div>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="icon-close"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                />
            </svg>
        `;

		rowProduct.append(containerProduct);

		total =
			total + parseInt(product.quantity * product.price.slice(1));
		totalOfProducts = totalOfProducts + product.quantity;
	});
	//local storage
	localStorage.setItem('carrito', JSON.stringify(allProducts));
	valorTotal.innerText = `$${total}`;
	countProducts.innerText = totalOfProducts;
};

//arreglo de todos los productos
let productos = [];

// Cargar productos desde JSON
fetch('productos.json')
.then(response => {
    if (!response.ok) {
        throw new Error('Error al cargar productos');
    }
    return response.json();
})
.then(data => {
    productos = data.productoss;
    console.log('Productos cargados:', productos);
})
.catch(error => {
    console.error('Error al cargar productos:', error);
    // Productos de respaldo en caso de error
    productos = [
        {
            nombre: "Zapatos Nike",
            descripcion: "Zapatillas deportivas nike ideal para correr",
            precio: 80.00,
            disponible: true
        },
        {
            nombre: "Audifonos",
            descripcion: "Audifonos de alta calidad, especial para hacer deportes",
            precio: 20.00,
            disponible: true
        },
        {
            nombre: "Reloj",
            descripcion: "Reloj Simple blanco",
            precio: 50.00,
            disponible: true
        },
        {
            nombre: "Smartwatch",
            descripcion: "Reloj Smart para vincular con tu celular y poder disfrutar de la multimedia mientras realizas actividades deportivas",
            precio: 90.00,
            disponible: true
        },
        {
            nombre: "Perfume",
            descripcion: "Perfume coco noil channel, para salir y que nadie se resista",
            precio: 50.00,
            disponible: true
        }
    ];
});

//Buscador
function buscarProductos(busqueda) {
    if (!busqueda.trim()) {
        return []; // Si la búsqueda está vacía, no devolver nada
    }
    
    var resultados = [];
    
    for (var i = 0; i < productos.length; i++) {
        if (productos[i].nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
            productos[i].descripcion.toLowerCase().includes(busqueda.toLowerCase())) {
            resultados.push(productos[i]);
        }
    }
    
    return resultados;
}


function mostrarResultados() {
    var busqueda = document.getElementById("busqueda").value;
    var resultados = buscarProductos(busqueda);
    
    // Obtener todos los elementos de productos
    var items = [
        { elemento: document.getElementById("item-1"), nombre: "Zapatos Nike" },
        { elemento: document.getElementById("item-2"), nombre: "Audifonos" },
        { elemento: document.getElementById("item-3"), nombre: "Reloj" },
        { elemento: document.getElementById("item-4"), nombre: "Smartwatch" },
        { elemento: document.getElementById("item-5"), nombre: "Perfume" }
    ];
    
    // Si no hay búsqueda, mostrar todos los productos
    if (!busqueda.trim()) {
        items.forEach(item => {
            item.elemento.style.display = "grid";
        });
        return;
    }
    
    // Ocultar todos los productos primero
    items.forEach(item => {
        item.elemento.style.display = "none";
    });
    
    // Mostrar solo los productos que coinciden con la búsqueda
    resultados.forEach(resultado => {
        var itemEncontrado = items.find(item => item.nombre === resultado.nombre);
        if (itemEncontrado) {
            itemEncontrado.elemento.style.display = "grid";
        }
    });
    
    // Si no hay resultados, se puede mostrar un mensaje
    if (resultados.length === 0 && busqueda.trim()) {
        console.log("No se encontraron productos que coincidan con la búsqueda");
    }
}

	
	
	
//boton de inicio
document.getElementById("btn").addEventListener("click", function(){
    // Limpiar la búsqueda y mostrar todos los productos
    document.getElementById("busqueda").value = "";
    mostrarResultados(); // Esto mostrará todos los productos
});

document.getElementById("btn").addEventListener("mouseover", function(){
    this.style.background = "#7f8c8d";
});

document.getElementById("btn").addEventListener("mouseout", function(){
    this.style.background = "black";
});

// Inicializar la página mostrando todos los productos
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar el carrito si hay productos guardados
    if (allProducts && allProducts.length > 0) {
        showHTML();
    }
    mostrarResultados();
});