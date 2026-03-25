
// getrecipes("pizza")

// document.querySelector("input").addEventListener("input", function () {
//     let text = document.querySelector("input").value
//     getrecipes(text)
// })


// function getrecipes(term) {
//     let myhttp = new XMLHttpRequest()
//     myhttp.open("GET", `https://forkify-api.jonas.io/api/v2/recipes?search=${term}`)
//     myhttp.send()
//     myhttp.addEventListener("load", function () {
//         if (myhttp.status >= 200 && myhttp.status < 300) {
//             alldata = JSON.parse(myhttp.responseText).data.recipes
//             displayData(alldata)
//         }

//     }
//     )
// }


// function displayData(arr) {
//     let cartoona = ""
//     for (let i = 0; i < arr.length; i++) {
//         cartoona += `

//           <div class="col-md-3">
//                     <img src="${arr[i].image_url}"
//                         class="w-100 imgs" alt="">

//                     <h3>${arr[i].title}</h3>
//                 </div>
//     `

//     }
//     document.getElementById("rowData").innerHTML = cartoona



// }

// function getrecipes() {
//     let myhttp = new XMLHttpRequest()
//     myhttp.open("GET", `https://forkify-api.jonas.io/api/v2/recipes?search=pizza`)
//     myhttp.responseType = "json"
//     myhttp.send()
//     myhttp.addEventListener("load", function () {
//         if (myhttp.status >= 200 && myhttp.status < 300) {
//             alldata = myhttp.response
//             console.log("pizza", alldata);

//         }

//     }
//     )
// }

// async function getpasta() {
//     let response = await fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pasta")
//     if (response.ok) {
//         let data = await response.json()
//         console.log('pasta', data);

//     }

// }




// async function getcorn() {

//     let response = await fetch("https://forkify-api.jonas.io/api/v2/recipes?search=corn")
//     if (response.ok) {
//         let data = await response.json()
//         console.log("corn", data);

//     }

// }



// async function getsalad() {
//     let response = await fetch("https://forkify-api.jonas.io/api/v2/recipes?search=salad")
//     if (response.ok) {
//         let data = await response.json()
//         console.log("salad", data);

//     }
// }

// (async function dataall() {
//     await getcorn()
//     await getpasta()
//     await getsalad()
// })
//     ()


// function welldone(x) {
//     console.log(x);

// }


// async function allrecipes() {
//     await getcorn()
//     await getpasta()
//     await getsalad()

//     console.log("alldone");

// }




// getsalad()


// function one(callback) {
//     console.log("one");
//     callback()
// }

// function four(callback) {
//     console.log("four");
//     callback()
// }

// function five(callback) {
//     console.log("five");
//     callback()
// }


// four(function () {
//     five(function () {
//         one(function () {
//             console.log("braaaaaaaaaaaaaaavooooooo");

//         })
//     })
// })


let searchinput = document.getElementById("searchinput")
let searchbtn = document.getElementById("searchBtn")
let alertMsg = document.getElementById("alertMsg")
searchbtn.addEventListener("click", function () {
    let term = searchinput.value.trim()
    if (term === "") {
        alertMsg.classList.remove("d-none")
        return
    }
    getrecipes(term)
})
searchinput.addEventListener("input", function () {
    alertMsg.classList.add("d-none")
})


getrecipes("corn")
async function getrecipes(term) {

    try {

        let response = await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${term}`)

        let data = await response.json()
        let allrecipes = data.data.recipes
        if (allrecipes.length === 0) {
            alertMsg.classList.remove("d-none")
            return
        }

        displayData(allrecipes)


    } catch (error) {
        alertMsg.classList.remove("d-none")

    }
}


function displayData(arr) {
    let cartoona = ""
    for (let i = 0; i < arr.length; i++) {
        cartoona += `
            <div class="col-md-3">
                    <div class="card">
                        <img class="card-img-top imgs" src="${arr[i].image_url}" alt="Title" />
                        <div class="card-body">
                            <h4 class="card-title">${arr[i].title.split(" ", 2).join(" ")}</h4>
                            <button data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="showdata('${arr[i].id}' )"class="btn btn-primary mx-auto py-2 w-100">show details</button>
                        </div>
                    </div>

                </div>
        
        `

    }
    document.getElementById("rowData").innerHTML = cartoona

}


async function showdata(id) {
    try {
        let response = await fetch(`https://forkify-api.jonas.io/api/v2/recipes/${id}`)
        if (response.ok) {
            let mody = await response.json()
            console.log(mody.data.recipe)
            document.getElementById("modalBody").innerHTML = `
        <img src="${mody.data.recipe.image_url}" alt="">
                    <h3>${mody.data.recipe.title}</h3>
        `
        }
        else {
            alert("mody")
        }
    }
    catch (error) {
        alert(error);

    }
}




