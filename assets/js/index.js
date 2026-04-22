const mahasiswa = {
    npm:"2428240034",
    nama:"Christian Witanto"
}
console.log(mahasiswa)
console.log(mahasiswa.npm)
console.log(mahasiswa.nama)

const hobi =["Berenang","Makan","Tidur",1,true]
console.log(hobi);

console.log(hobi[1]);
console.log(hobi[0]);

const data =[{
    "nama" : "Christian Witanto",
    "npm" : "2428240034",
    "List_Nilai" :[
        "A",
        "A",
        "B+"
    ]
    },
    {
    "nama" : "Darren Ariyo JT",
    "npm" : "2428240018",
    "List_Nilai" :[
        "B+",
        "A-",
        "A"
    ]
    }
]

console.log(data[0].nama);
console.log(data[0].npm);
console.log(data[1].nama)
console.log(data[1].List_Nilai[1]);
console.log(data[1].List_Nilai);

// DOM
const heroElement = document.getElementById("hero-element")
const subheroElement = document.getElementById("subhero-element")
const clickSaya = document.getElementById("click-saya")

console.log(heroElement);
console.log(subheroElement);

heroElement.innerText ="Hello"
subheroElement.innerHTML="<i>CSS</i>"

clickSaya.addEventListener("click",() => {
    heroElement.innerText="Belajar JavaScript"
})

//---------
//Local Storage

const formMahasiswa = document.getElementById("form-mahasiswa")

formMahasiswa.addEventListener("submit",(event) => {
    event.preventDefault()

    const form = new FormData(formMahasiswa)
    const data = Object.fromEntries(form)

    console.log(data);
    
    localStorage.setItem(
        "mahasiswa_data",
        JSON.stringify(data))
})