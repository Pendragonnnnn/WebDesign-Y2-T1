let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!
var node = container1.children[2];
container2.appendChild(node);

//  2- Remove item 4
// YOUR CODE !!
var node = container2.children[0];
container2.removeChild(node);
   
// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!
var newChild = document.createElement("div");
newChild.textContent = "10";
newChild.classList.add("item");
container3.appendChild(newChild);

//  4- Set all items located in a blue container to red
// YOUR CODE !!
    var items = document.querySelectorAll(".containerBlue");
    for (let item of items){
        item.style.color = "red";
    }