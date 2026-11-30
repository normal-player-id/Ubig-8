const btnBukaModal = document.getElementById("bt_Kontak"); 
const elemenModal = document.getElementById("modal"); 
const btnTutupModal = document.getElementById("btnTutupModal");
const bt_tema = document.getElementById("bt_tema_id")
const body = document.querySelector('body');
const div_skill = document.getElementsByClassName("skill-matrix")[0];
const div_project = document.getElementById("project");
const projectCount = document.getElementById("projectCount");
const filterButtons = document.querySelectorAll(".tombol-filter");

let gelap = true;

let projects = [];

let skills = [];





ready();
async function ready()
{

    skills = await ambil_data_skill();
    projects = await ambil_data_project();
    summonSkills();

    filterProjects("Semua");

    update_ui();
}

async function ambil_data_skill()
{
    try
    {
        const response = await fetch("data/skill.json");

        if (!response.ok)
        {
            throw new Error("HTTP Error: " + response.status);
        }

        const data = await response.json();

        return data;
    }
    catch (error)
    {
        console.error("Gagal mengambil data:", error);
        console.log("gua balikin array kosong []");
        return [];
    }
}

async function ambil_data_project()
{
    try
    {  
        const response = await fetch("data/projects.json");
        
        if (!response.ok)
        {
            throw new Error("HTTP Error: " + response.status);
        }

        const data = await response.json();

        return data;
    }
    catch (error)
    {
        console.error("Gagal mengambil data:", error);
        console.log("gua balikin arry kosong []")
        return []
    }
}
function buka_modal()
{
    elemenModal.classList.add('show');
}
function tutup_modal()
{
    elemenModal.classList.remove('show');
}

function ganti_tema()
{
    body.classList.toggle('light-mode');
    if (gelap == true)
    {
        gelap = false;
    }
    else if (gelap == false)
    {
        gelap = true;
    }
    update_ui()
}
function update_ui()
{
    if (gelap)
    {
        bt_tema.innerText = "tema cahaya lilahi??";
    }
    else
    {
        bt_tema.innerText = "tema kegelapan?";
    }
}
console.log(div_skill);
function summonSkills() 
{
    for (const skill of skills) 
    {
        const slot = document.createElement("div");

        slot.className = "skill-badge";
        slot.textContent = skill;

        div_skill.appendChild(slot);
    }
}
function summonProjects(data = projects)
{
    div_project.innerHTML = "";
    projectCount.innerText =
    `Menampilkan ${data.length} dari ${projects.length} proyek`;
    for (const project of data)
    {
        const slot = document.createElement("div");

        slot.className = "project-card";
        slot.innerHTML = `
            <h2>${project.nama}</h2>
            <p> ${project.kategori}</p>
            <p>${project.deskripsi}</p>
            <a href="${project.link}" target="_blank">${project.link_des}</a>
        `;
        div_project.appendChild(slot);
    }
}
function filterProjects(tipe = "Semua")
{
    const filtered = tipe == "Semua"
        ? projects
        : projects.filter(project => project.kategori == tipe);

    summonProjects(filtered);
    filterButtons.forEach(button => {
        button.classList.remove("aktif");
    });

    const activeButton = document.getElementById(
        tipe === "Semua" ? "filterSemua" :
        tipe === "HTML" ? "filterHTML" :
        tipe === "CSS" ? "filterCSS" : 
        tipe === "Godot" ? "filterGD" :
        tipe === "Unity" ? "filterU" :
        tipe === "Py" ? "filterPY" :
        tipe === "IoT" ? "filterIoT" :
        tipe === "C#" ? "filterC#" : "filterJS"
    );

    activeButton.classList.add("aktif");
}