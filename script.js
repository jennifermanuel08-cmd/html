class User {
    constructor (level, imageURL, points, name, description, color, linkedInURL){
        this.level = level;
        this.imageURL = imageURL;
        this.points = points;
        this.name = name;
        this.description = description;
        this.color = color;
        this.linkedInURL = linkedInURL;
    }
}

const eliza = new User (22, 
    "https://cdn-icons-png.flaticon.com/512/147/147144.png",
     13232, 
     "Eliza",
     "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.", 
     "#F2C684", 
     "https://www.linkedin.com/" );
    
const shanaz = new User (24, 
    "https://cdn-icons-png.flaticon.com/512/147/147144.png",
     9273, 
     "Shanaz",
     "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.", 
     "#2c8a2e", 
     "https://www.linkedin.com/" );

const zakia = new User (19, 
    "https://cdn-icons-png.flaticon.com/512/147/147144.png",
     61834, 
     "Zakia",
     "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.", 
     "#396fb5", 
     "https://www.linkedin.com/" );

const dounia = new User (10, 
    "https://cdn-icons-png.flaticon.com/512/147/147144.png",
     7163, 
     "Dounia",
     "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.", 
     "#ac3636", 
     "https://www.linkedin.com/" );


const allUser = [];
allUser.push(eliza);
allUser.push(shanaz);
allUser.push(zakia);
allUser.push(dounia);

console.log(allUser);

//append user card to the dom
//(level, imageURL, points, name, description, color, linkedInURL)
function addUserCardToDom(user){
    //const cardContainer = document.getElementById('cont');
    const $cardContainer = $("#cont");
    //cardContainer.innerHTML +=`
    $cardContainer.append(`
    <div class="cards">
        
        <section class = "left-info" style="background-color:${user.color}">
            <p id="userlabel">Level ${user.level}</p>    
            <img src="${user.imageURL}" alt="male with beard">
            <p id="userpoints-${user.name}">${user.points}</p>
            <div class = "flex-wrap">
                <button class ="plus-minus-button" onclick= "decrementPoints('${user.name}')">-</button>
                <button class ="plus-minus-button" onclick= "incrementPoints('${user.name}')">+</button>
            </div>
        </section>

        <section class="right-info">
            <header>
                <h2 class="name">${user.name}</h2>
            </header>
            <p id="user-description">${user.description}</p>
            <section class="linkedinlink">
                <a href="${user.linkedInURL}" target="_blank">
                    <i class="fa fa-linkedin-square"></i>
                </a>
            </section>
        </section>
    </div>`)
}

//clear container and render all users 
function renderUsersToDom(userList){
    //clear first so we dont duplicate cards when re-rendering
    // document.getElementById("cont").innerHTML = "";
    $("#cont").empty();
    for (const user of userList){
        addUserCardToDom(user);
    }
}

renderUsersToDom(allUser);

function incrementPoints(name){

    const user = allUser.find((user) => user.name === name);
    user.points+=1;
    //document.getElementById(`userpoints-${user.name}`).textContent = `${user.points}`
    $(`#userpoints-${user.name}`).text(`${user.points}`)
}

function decrementPoints(name){
    const user = allUser.find((user) => user.name === name);
    user.points-=1;
    //document.getElementById(`userpoints-${user.name}`).textContent = `${user.points}`
     $(`#userpoints-${user.name}`).text(`${user.points}`)
}

function sortUsers(value){
    //const property = document.getElementById("sortBy").value;
    const $property=$("#sortBy").val()
    allUser.sort((a,b)=>{
        if (a[$property]> b[$property]) return 1;
        if (a[$property]< b[$property]) return -1;
        return 0
    })
    renderUsersToDom(allUser)
}