var width = document.getElementById("width");
var length = document.getElementById("length");
var graphUpdate = document.getElementById("graphUpdate");
var startX = document.getElementById("startX");
var startY = document.getElementById("startY");
var startUpdate = document.getElementById("startUpdate");
var startCell;
var endX = document.getElementById("endX");
var endY = document.getElementById("endY");
var endCell;
var execute = document.getElementById("execute");

var array = [];

graphUpdate.addEventListener("click", function() {
    width = width.value;
    length = length.value;
    createGraph();
});

// let arr = [1,2,3]
// arr[0] == 1
// arr[1] == 2
// let x = 1
// arr[x] == 2


// array = [[1,2,3], [4,5,6]]
// array[0] == [1,2,3]
// array[0][1] == 2

startUpdate.addEventListener("click", function(x, y) {
    x = startX.value;
    y = startY.value;
    startCell = array[y][x];
    startCell.td.style.backgroundColor = "yellow";
    console.log("start cell shown");
});

endUpdate.addEventListener("click", function(x, y) {
    x = endX.value;
    y = endY.value;
    endCell = array[y][x];
    endCell.td.style.backgroundColor = "red";
    console.log("end cell shown");
});

execute.addEventListener("click", bfs);


div = document.getElementById("graph");
table = document.createElement("table");
div.appendChild(table);

class cell {
    constructor(x, y, visited, wall, td) {
        this.x = x;
        this.y = y;
        this.visited = visited;
        this.wall = wall;
        this.td = td;
        this.neighbors = [];
    }
}

function createGraph() {
    for(let l = 0; l < length; l++) {
        row = document.createElement("tr");
        table.appendChild(row);
        array.push([]);
        for(let w = 0; w < width; w++) {
            td = document.createElement("td");
            let newCell = new cell(w, l, false, false, td);
            row.appendChild(td);
            array[l].push(newCell);
            td.addEventListener("click", function() {
                console.log("Cell " + w + ", " + l + " clicked");
                let tdCell = array[l][w];
                console.log(tdCell);
                if (tdCell.wall) {
                    tdCell.wall = false;
                    this.style.backgroundColor = "white";
                } else {
                    tdCell.wall = true;
                    this.style.backgroundColor = "black";
                }
            });
        }
    }
    for(let l = 0; l < length; l++) {
        for(let w = 0; w < width; w++) {
            if (l-1 >= 0) {
                array[l][w].neighbors.push(array[l-1][w]);
            } if (l+1 < length) {
                array[l][w].neighbors.push(array[l+1][w]);
            } if (w-1 >= 0) {
                array[l][w].neighbors.push(array[l][w-1]);
            } if (w+1 < width) {
                array[l][w].neighbors.push(array[l][w+1]);
            }
        }
    } 
    console.log(array);
}

function bfs() {
    let queue = [];
    let current;
    queue.push(startCell);
    startCell.visited = true;
    while (queue.length != 0 ) {
        var foundgoal;
        current = queue.shift();
        console.log(current);
        for (let i = 0; i < current.neighbors.length; i++) {
            if (current.neighbors[i].visited == true) {
                continue;
            } if (current.neighbors[i].wall == true) {
                continue;
            } if (current.neighbors[i] == endCell) {
                foundgoal = true;
                console.log("Goal Found")
                break;
            } else {
                queue.push(current.neighbors[i]);
                current.neighbors[i].visited = true;
                //current.style.backgroundColor = "lime"
            }
        } if (foundgoal == true) {
            break;
        }
    }
}