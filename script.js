//ADDING TASK

let container = document.getElementById("Container");
let add = document.getElementById("Add");
let inputHeading = document.getElementById("input-field-heading");
let description = document.getElementById("input-field-description");


function addelement() {
    if (container.style.display === "none") {
        container.style.display = "flex";
        document.getElementById("input-field-heading").value = "";
        document.getElementById("input-field-description").value = "";
    }
    else {
        container.style.display = "none";
    }

}

add.addEventListener("click", addelement);


description.addEventListener("input", () => {
    description.style.opacity = "0.5";
});
inputHeading.addEventListener("input", () => {
    description.style.opacity = "0.5";
});

//cancel to add task

let cancelBtn = document.getElementById("btn-cancel");

function canceling() {
    container.style.display = "none";
}
cancelBtn.addEventListener("click", canceling);


//removing and listing the task

let confirmBtn = document.getElementById("btn-confirm");

let DATA = [];
function listing() {
    let listHeading = document.getElementById("input-field-heading").value;
    let listDescription = document.getElementById("input-field-description").value;
    listHeading == "" ? listHeading = "Enter Task" : listHeading;
    listDescription == "" ? listDescription = "Description" : listDescription;
    const data = {
        listHeading,
        listDescription,
        id: crypto.randomUUID()
    }
    DATA.push(data);
    let task = document.createElement("div");
    task.id = `${data.id}`;
    task.className = "task";

    task.innerHTML = `
        <div class="tick">
            <input type="checkbox" class="checkbox">
        </div>
        <div class="checkboxContainer">
            <label for="checkbox">
                <p class="checkbox-heading">${listHeading}</p>
            <label for="checkbox">
                <p class="checkbox-description">${listDescription}</p>
            </label>
        </div>
        <div class="customize">
            <button class="edit-btn" >edit</button>
            <button class="remove-btn" >Remove</button>
        </div>`;

    let H = document.getElementById("H");
    H.appendChild(task);
    container.style.display = "none";

}

confirmBtn.addEventListener("click", listing);

let removedata = [];

function removeTask(event) {
    let ed = event.target.closest(".task");
    const edid = ed.id;
    const edindex = DATA.findIndex(item => item.id == edid);
    removedata = DATA.splice(edindex, 1);

    ed.remove();

}

//editing the task

function editTask(event) {
    let ed = event.target.closest(".task");
    let ch = ed.querySelector(".checkbox-heading").textContent;
    let cd = ed.querySelector(".checkbox-description").textContent;

    ed.innerHTML = `
            <div class="edit-input-container">
                <textarea class="edit-input-field" id="edit-input-field-heading" placeholder="Enter Task">${ch}</textarea>
                <textarea class="edit-input-field" id="edit-input-field-description" placeholder="Description">${cd}</textarea> <br>
                <input class="edit-input-field" id="edit-date" type="date">
            </div>
            <div class="edit-confirm-container"><button class="edit-confirm-btn" id="edit-btn-confirm">Confirm</button>
                <button class="edit-cancel-btn" id="edit-btn-cancel">Cancel</button>
            </div>
    `
    ed.style.cssText = `
            display: flex;
            flex-direction: column;
            back
            border: 2px solid #5f5f5f;
            border-radius: 10px;
            height: 135px;
            width: 475px;
            padding: 7px 0px 13px 4px;
            margin: 10px 10px 0 10px;
    `
};


function editConfirm(event) {
    let ed = event.target.closest(".task");
    let newch = ed.querySelector("#edit-input-field-heading").value;
    let newcd = ed.querySelector("#edit-input-field-description").value;
    ed.innerHTML = `<div class="tick">
            <input type="checkbox" class="checkbox">
        </div>
 
        <div class="checkboxContainer">
            <label for="checkbox">
                <p class="checkbox-heading">${newch == "" ? "Enter Task" : newch}</p>
            </label>
            <label for="checkbox">
                <p class="checkbox-description">${newcd == "" ? "Description" : newcd}</p>
            </label>
        </div>
        <div class="customize">
            <button class="edit-btn" >edit</button>
            <button class="remove-btn" >Remove</button>
        </div>
    `
    const edid = ed.id;
    const edindex = DATA.findIndex(DATA => DATA.id == edid);
    const eddata = DATA[edindex];
    eddata.listHeading = newch;
    eddata.listDescription = newcd;

    ed.style.cssText = "";
}

function editCancel(event) {
    let ed = event.target.closest(".task");
    const edid = ed.id;
    const edindex = DATA.findIndex(DATA => DATA.id == edid);
    const eddata = DATA[edindex];



    ed.innerHTML = `<div class="tick">
            <input type="checkbox" class="checkbox">
        </div>
 
        <div class="checkboxContainer">
            <label for="checkbox">
                <p class="checkbox-heading">${eddata.listHeading} </p>
            </label>
            <label for="checkbox">
                <p class="checkbox-description">${eddata.listDescription}</p>
            </label>
        </div>
        <div class="customize">
            <button class="edit-btn" >edit</button>
            <button class="remove-btn" >Remove</button>
        </div>
    `
    ed.style.cssText = "";

}

function check(event) {
    if (event.target.classList.contains("remove-btn")) {
        removeTask(event);
    }
    else if (event.target.classList.contains("edit-btn")) {
        editTask(event);
    }
    else if (event.target.classList.contains("edit-confirm-btn")) {
        editConfirm(event);
    }
    else if (event.target.classList.contains("edit-cancel-btn")) {
        editCancel(event);
    }
    else if (event.target.classList.contains("checkbox")) {
        checked(event);
    }

}

let H = document.getElementById("H");
H.addEventListener("click", check);
H.addEventListener("change", check);


function checked(event) {
    let ed = event.target.closest(".task");
    const edid = ed.id;
    const edindex = DATA.findIndex(DATA => DATA.id == edid);
    const eddata = DATA[edindex];
    console.log(ed.querySelector(".checkbox").checked);
    if (ed.querySelector(".checkbox").checked) {
        ed.innerHTML = `
        <div class="checkboxContainer">
            <label for="checkbox">
                <del><p class="checkbox-heading">${eddata.listHeading} </p></del>
            </label>
            <label for="checkbox">
              <s><p class="checkbox-description">${eddata.listDescription}</p></s>
            </label>
        </div>
        <div class="customize">
            <button class="remove-btn" >Remove</button>
        </div>
        `;
    };
    ed.style.opacity = " 0.6"
    ed.querySelector(".remove-btn").style.cssText = `background-color: #6b7280;
            color: white;
            border: none;
            border-radius: 7px;
            padding: 5px 10px 5px 10px;
            font-size: small;
            margin-right: 8px;
            transition: opacity 0.10s , background-color 0.15s;`

}

let searchBox = document.getElementById("search-inputs");

searchBox.addEventListener("keyup", function () {

    let text = searchBox.value.toLowerCase();
    for (let i = 0; i < DATA.length; i++) {

        let singledata = DATA[i];
        let lh = singledata.listHeading;
        lh = lh.toLowerCase();
        if (lh.includes(text)) {
            let task = document.getElementById(singledata.id);
            task.style.display = "flex";
        }
        else {
            let task = document.getElementById(singledata.id);
            task.style.display = "none";
        }
    }
});

let searchIcon = document.querySelector(".search-icon");
searchIcon.addEventListener("click", function () {
    if (document.getElementById("search-inputs").style.display === "none") {
        document.getElementById("search-inputs").style.display = "block";
    }
    else {
        document.getElementById("search-inputs").style.display = "none";
    }
});