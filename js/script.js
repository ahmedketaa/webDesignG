

var productNameInput = document.getElementById("productName");
var nameRegex =/^[A-Za-z]{3,8}$/

var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory")
var productQuantityInput = document.getElementById("productQunt")
var productDescInput = document .getElementById("productDesc")
var productId = document.getElementById("productID")
var searchInput = document.getElementById("searchInput")
var nameAlert = document.getElementById("nameAlert")
var currentIndex;

var addBtn =document.getElementById("addBtn")




var products = JSON.parse(localStorage.getItem("myProducts")) || []
// =========================Validation functions========================================

productNameInput.onkeyup =function(){
        if(nameRegex.test(productNameInput.value)){
            console.log("true");
            productNameInput.classList.add("is-valid");
            productNameInput.classList.remove("is-invalid")
            addBtn.classList.remove("disabled")
             nameAlert.classList.remove("d-block")
             nameAlert.classList.add("d-none")



            
        }else{
            console.log("false");
             productNameInput.classList.remove("is-valid")
             productNameInput.classList.add("is-invalid")
             addBtn.classList.add("disabled")
             nameAlert.classList.remove("d-none")
             nameAlert.classList.add("d-block")
            
        }
}




// ====================add data==========================================

addBtn.onclick =function(){
   

    if(addBtn.innerHTML === "add product"){

        addProduct()
    }else{
        console.log("run");
        
        updateProduct()
    }
}

 function addProduct(){
    if(!nameRegex.test(productNameInput.value)){
        console.log("false");
        return
        
    }

   var productData ={
    name:productNameInput.value,
    id: productId.value,
    category: productCategoryInput.value,
    description:productDescInput.value,
    price: productPriceInput.value,
    quantity:productQuantityInput.value
   }

   products.push(productData)


   


   localStorage.setItem("myProducts", JSON.stringify(products))

    
    displayData(products)


    clearForm()
 


   
}


function 




clearForm(){
    productId.value = '';
    productPriceInput.value='';
    productDescInput.value='';
    productNameInput.value =''
    productCategoryInput.value='';
    productQuantityInput.value=''

}


// ====================delete data==========================================

function deleteProduct(index){
    products.splice(index,1)

    displayData(products)

localStorage.setItem("myProducts", JSON.stringify(products))
    
    
}

// ====================view data==========================================
displayData(products)

function displayData(products){

    var productContainer=''
for (let i = 0; i < products.length; i++) {
    
    productContainer +=
        `
             <tr>
                        <td>${products[i].id}</td>
                        <td>${products[i].name}</td>
                        <td>${products[i].price}</td>
                        <td>${products[i].category}</td>
                        <td>${products[i].quantity}</td>
                        <td>${products[i].description}</td>
                        <td><button onclick="getProductInfo(${i})" class="btn btn-warning">update</button> </td>
                        <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button> </td>
                    </tr>
    
    `
}
   

    document.getElementById("productRow").innerHTML = productContainer
}


// ====================search data==========================================
 

searchInput.onkeyup = function(){
        var searchArr=[]
    for (let i = 0; i < products.length; i++) {
        if(products[i].name.toLowerCase().includes(searchInput.value.toLowerCase()) ){
                searchArr.push(products[i])
        }
     
    }

    displayData(searchArr)
         
}



// ====================Update data==========================================

function getProductInfo(index){
        currentIndex =index
    productId.value = products[index].id;
    productPriceInput.value=products[index].price;
    productDescInput.value=products[index].description;
    productNameInput.value =products[index].name
    productCategoryInput.value=products[index].category;
    productQuantityInput.value=products[index].quantity
    addBtn.innerHTML ="update product"

}


function updateProduct(){
    var productData ={
    name:productNameInput.value,
    id: productId.value,
    category: productCategoryInput.value,
    description:productDescInput.value,
    price: productPriceInput.value,
    quantity:productQuantityInput.value
   }


    products[currentIndex]= productData;
        displayData(products)
        clearForm()
    localStorage.setItem("myProducts",JSON.stringify(products))


    addBtn.innerHTML="add product"

}

// =================Regex===================================================




