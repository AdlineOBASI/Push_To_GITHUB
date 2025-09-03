async function loadProfile() {
    try{
        const response=await fetch("https://randomouser.me//api?results=10");
        if (!response.ok)
            throw new Error ("Network response was not ok");
        const data= await response.json();
    const users= data.results;

    const container=document.getElementById("profiles-container");
    container.innerHTML="";
    users.forEach(element => {
        const card= document.createElement("div");
        card.className="user-card";
        card.innerHTML=`
        <img src="${element.picture.large}" alt="Profile Picture">
        <h2>${element.name.first} ${element.name.last} </h2>
        <p>Email:${element.email}</p>
        <p>Location:${element.location.city},${element.location.country}</p>
        
        
        `;
        container.appendChild(card);
        
    });
} catch(error) {
    console.error("There has been a problem with your fetch operation:",error);
 }
}