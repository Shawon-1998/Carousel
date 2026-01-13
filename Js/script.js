const imgs = document.querySelector('#imgs')
const leftBtn = document.querySelector('#left')
const rightBtn = document.querySelector('#right')
const img = document.querySelectorAll('#imgs img')

let idx = 0

const changeImage = () => {
    if (idx > img.length - 1) {idx = 0}
    else if (idx < 0) {idx = img.length - 1}
    imgs.style.transform = `translateX(${-idx * 500}px)`
}

imgs.addEventListener('click', () => {
    idx++
    changeImage()
})

leftBtn.addEventListener('click', () => {
    idx--
    changeImage()
})
rightBtn.addEventListener('click', () => {
    idx++
    changeImage()
})



// const run = ()=>{
//     idx++
//     changeImage()
// }
// const changeImage = ()=>{
//     if(idx > img.length - 1){
//         idx = 0
//     }else if(idx < 0){
//         idx = img.length - 1
//     }
//     imgs.style.transform =`translateX(${-idx * 500}px)`
// }
// let interval =setInterval(run,2000)