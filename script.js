const board = document.getElementById('board')
const statusText = document.getElementById('statusText')
const resetBtn = document.getElementById('resetBtn')

let Game = Array(9).fill('')
let turn = "x"
let Gemeover = false

function createBoard() {
    board.innerHTML = ''
    Game.forEach((text, index) => {
        let Box = document.createElement('div')
        Box.classList.add('cell')
        Box.innerText = text
        Box.addEventListener('click', () => start(index))
        board.appendChild(Box)
    })
}

function start(index) {
    if (Gemeover == false && Game[index] == ''){
    Game[index] = turn;       
    createBoard()
        if (turn == "x") {
         turn = "o"
        }else {
            turn = "x"
        }
        statusText.innerText = 'Player Turn = ' + turn;
       
    }

}

createBoard()