const startBtn = document.getElementById("startExam")
const examFrame = document.getElementById("examFrame")
const examContainer = document.getElementById("examContainer")

let examUrl = ""

async function loadExam(){

const { data, error } = await db
.from("exam_links")
.select("*")
.eq("id",1)
.single()

if(error){
console.error(error)
alert("Gagal mengambil soal")
return
}

if(data){
examUrl = data.form_url
}

}

startBtn.onclick = async () => {

await loadExam()

if(!examUrl){
alert("Soal belum tersedia")
return
}

enterFullscreen()

examFrame.src = examUrl

examFrame.setAttribute(
"sandbox",
"allow-forms allow-scripts allow-same-origin allow-popups"
)

examContainer.classList.remove("hidden")

enableAntiCheat()

}


function enterFullscreen(){

const el = document.documentElement

if(el.requestFullscreen){
el.requestFullscreen()
}

}


// anti cheat
function enableAntiCheat(){

document.addEventListener("contextmenu",e=>{
e.preventDefault()
})

document.onkeydown = function(e){

if(e.key === "F12"){
return false
}

if(e.ctrlKey && e.shiftKey && e.key === "I"){
return false
}

}

document.addEventListener("visibilitychange",()=>{

if(document.hidden){
alert("Terdeteksi keluar halaman!")
}

})

}