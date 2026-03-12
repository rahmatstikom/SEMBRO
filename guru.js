const usernameInput = document.getElementById("username")
const passwordInput = document.getElementById("password")

const loginBtn = document.getElementById("loginBtn")

const loginBox = document.getElementById("loginBox")
const panelGuru = document.getElementById("panelGuru")

const formLink = document.getElementById("formLink")
const saveLink = document.getElementById("saveLink")


// LOGIN
loginBtn.onclick = () => {

const user = usernameInput.value
const pass = passwordInput.value

if(user === "guru" && pass === "go231213"){

loginBox.classList.add("hidden")
panelGuru.classList.remove("hidden")

}else{

alert("Login salah")

}

}


// SIMPAN LINK
saveLink.onclick = async () => {

const url = formLink.value

if(!url){
alert("Link tidak boleh kosong")
return
}

const { data, error } = await db
.from("exam_links")
.upsert({
id:1,
form_url:url
})

if(error){

console.error(error)
alert("Gagal menyimpan link")

}else{

alert("Link berhasil disimpan")

}

}