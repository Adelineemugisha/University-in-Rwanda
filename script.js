// Database of Universities
const universities = [
    {
        id: "UR",
        name: "University of Rwanda (UR)",
        shortDesc: "The largest public higher education institution in Rwanda, with 7 campuses.",
        semester: "It has semester system ( the main semester Starts around September/October)",
        applicationsOpen: " mid-June",
        faculties: [
            "College of Science and Technology (CST). location: Nyarugenge Campus",
            "College of Medicine and Health Sciences (CMHS). location: Remera Campus",
            "College of Business and Economics (CBE). location: Gikondo Campus (operating in Huye)",
            "College of Agriculture, Animal Sciences and Veterinary Medicine (CAVM). location: Busogo Campus",
            "College of Education. location: Rukara Campus (Kayonza)",
            "College of Agriculture/Veterinary Medicine. Location: Nyagatare Campus",
            "Nursing and Midwifery branch. Location: Huye campus",
            "Business and Economics branch. Location: Huye campus"
        ],
        websites: [
            { name: "Official Website", url: "https://ur.ac.rw" },
            { name: "Busogo Campus", url: "https://ur.ac.rw/?Busogo-Campus" },
            { name: "Gikondo Campus", url: "https://www.ur.ac.rw/?Gikondo-Campus" },
            { name: "Rukara Campus", url: "https://www.ur.ac.rw/?Rukara-campus" },
            { name: "Nyarugenge Campus", url: "https://www.ur.ac.rw/?Nyarugenge-campus" },
            { name: "Nyagatare Campus", url: "https://www.ur.ac.rw/?Nyagatare-Campus" },
            { name: "Remera Campus", url: "https://www.ur.ac.rw/?Remera-campus" },
            { name: "Huye Campus", url: "https://www.ur.ac.rw/?Huye-Campus" }
        ]
    },
    {
        id: "AUCA",
        name: "Adventist University of Central Africa (AUCA)",
        shortDesc: "A private Adventist Christian university operating on three campuses in Kigali.",
        semester: "Semester 1 (September) & Semester 2 (March)",
        applicationsOpen: "June/Summer Intake: Opens in April. January Intake: Mid-November to early December",
        faculties: [
            "Faculty of Business Administration",
            "Faculty of Information Technology",
            "Faculty of Theology",
            "Faculty of Education",
            "Masoro Campus (Main Campus)",
            "Gishushu Campus",
            "Ngoma Nursing Campus"
        ],
        websites: [
            { name: "Official Website", url: "https://auca.ac.rw" },
            { name: "Campuses Website", url: "https://whed.net/institutions/IAU-019490" }
        ]
    },
    {
        id: "ALU",
        name: "African Leadership University (ALU)",
        shortDesc: "An innovative institution focused on developing the next generation of African leaders.",
        semester: "Trimester intakes (January, May, September)",
        applicationsOpen: "September 2026 Cohort open now",
        faculties: [
            "BSc in Software Engineering",
            "BA in Entrepreneurial Leadership",
            "BSc in Computer Science"
        ],
        websites: [
            { name: "Official Website", url: "https://alueducation.com" }
        ]
    },
    {
        id: "CUR",
        name: "Catholic university of Rwanda",
        shortDesc: "  is a prominent, accredited private higher education institution that blends academic instruction with values-based ethical leadership",
        Semester: "  two semesters",
        applicationsOpen: "opening around June",
        faculties: [
         "Bachelor with Honors in Catechesis",
         "Bachelor with Honors in Religious Sciences",
         " Bachelor's Degree in Management and Accounting, option Accounting",
         "Bachelor's Degree in Management and Accounting, option of Finance and Banking",
          " Bachelor's Degree in Commercial Engineering",
          "Bachelor of Education in Biology and Chemistry",
          "Bachelor of Education Mathematics and Biology",
          "Bachelor of Education in Mathematics and Chemistry",
          "Bachelor of Education in Economics and Computer Science",
          "Bachelor of Education in Mathematics and Computer Science",
          "Bachelor of Education in Mathematics and Computer Science",
          "Bachelor of Education in English and French",
          "There are more than 35+ bachelor's progarm look at there official websites for more info!"
        ],
        websites: [
       {name: " Official website", location: "Kigali", url: "https://www.cur.ac.rw/"
       },
       {
        name: "Huye Campus", location: "Taba, Huye", url: "https://www.cur.ac.rw/web?about_cur"
       },
       {name: "Save Campus", location: "Gisagara, Save", url: "http://rw84364-catholic-university-of-rwanda-save-campus.contact.page/"},
       {name: "Kigali Campus", location: "Kigali, Nyamirambo", url: "https://www.cur.ac.rw/kigaliCampus"}
        ]


    },
    {
        id: "UoK",
        name: "University of Kigali",
        shortDesc: "chartered private university in Rwanda recognized as a leading destination for business, law, and digital technology studies.",
        Semester: " Three-term trimester system per academic year",
        applicationsopen: " applications open continuously",
        faculties: [
            "Bachelor of Arts in Public Administration and Local Governance",
            "Bachelor of Science with Honours in Marketing",
            "Bachelor of Science with Honours in Supplies and Procurement Management",
            "Bachelor of Science with Honours in Information Technology",
            "Bachelor of Science with Honours in Computer Science",
            "Bachelor of Science with Honours in Business Information Technology",
            "Bachelor of Science with Honours in Economics",
            "Bachelor of Science with Honours in Finance",
            "Bachelor of Science with Honours in Accounting",
            "Bachelor of Education with Honours in Early Childhood Development Education",
            "Bachelor Degree with Honours in Law"

        ],
        websites: 
        [
            {name: "Official website", location: "", url: " https://uok.ac.rw/"},
            {name: "Kacyiru Campus", location: "KIGALI, kacyiru", url: "https://uok.ac.rw/kigali-main-campus/"},
            {name: " Remera campus", location: " Kigali, Remera", url: " https://uok.ac.rw/remera-campus/"},
            {name: "Musanze campus", location: "Musanze", url: " https://uok.ac.rw/musanze-campus/"}

        ]
    },
    {
        id: "MKU",
        name: "Mount Kigali University",
        shortDesc: " recognized for its diverse international faculty, cross-border regional ties, and unparalleled practical training facilities",
        semester: "three trimesters",
        applicationsopen: " accepts applications year-round",
        faculties: [ 
         "Bachelor of Business Information & Communication Technology (BBICT)",
         "Bachelor of Science in General Nursing (BSCN )",
         "Bachelor of Science in Medical laboratory Sciences",
         "Bachelor of Science in Public Health (BPH)",
         "Bachelor of Business Management (BBM)options",
         "Bachelor of Arts in Mass Media & Communication",
         "Bachelor of Science with Honours in Economics and Statistics",
         "Bachelor of Education in History & Geography",
         "Bachelor of Education in Mathematics & Physics",
         "Bachelor of Education in Biology & Chemistry"
        ],
        websites: 
        [
      {name: "official website", location: "Kigali, Rwanda", url: "https://mkur.ac.rw/"}
        ]
    },
     {
        id: "ULK",
        name: "Kigali Independent University",
        shortDesc: " one of the oldest, largest, and most highly regarded private universities in Rwanda, known for its strict ethical standards and career-oriented academic tracks.",
        semester: " two semesters per year",
        applicationsopen: " open around September",
        faculties: [ 
          "Department of Sociology",
          "Rural Development",
          "Accounting",
          "Economics",
          "Computer Science",
          "Development Studies",
          "International Relations",
          "Law",
          "Finance"
        ],
        websites: 
        [
            {name: "Official website", location:" Kigali, Gisozi", url: "https://ulk.ac.rw/"}
        ]
    },
     {
        id: "Ines Ruhengeri",
        name: "Ines Ruhengeri",
        shortDesc: "a leading, fully accredited private research university in Rwanda explicitly focused on balancing rigorous theoretical learning with hands-on practical application.",
        semester: " two-semester academic year",
        applicationsopen: " March and September",
        faculties: [ 
          "Civil Engineering",
           "Biotechnologies",
           "Biomedical Laboratory Sciences",
           "Computer Science",
           "Land Survey",
           "Statistics Applied to Economy",
           "Enterprises Management",
           "Applied Economics",
           "Law",
           "French and English",
           "Water Engineering",
           "Information Sciences And Library Management",
           "Public Administration and Good Governance",
           "Land Management and Valuation",
           "There's more degree look for their website for more info:"
        ],
        websites: 
        [
            {name: "Official website", location:" Musanze", url: "https://digitalcampus.ines.ac.rw/admission/"}
        ]
    },
     {
        id: "IPRC",
        name: "Integrated Polytechnic Regional College",
        shortDesc: "While they are public institutions rather than private ones, they are the absolute authority on engineering and hands-on industrial technology degrees in the country.",
        semester: " two semesters per year",
        applicationsopen: " March to April and July to October",
        faculties: [ 
          "Information Technology",
          "Construction Technology",
          "Quantity Surveying",
          "Water and Sanitation Technology",
          "Geomatics",
          "Highway Technology",
          "Mining Technology",
          "Crop Production",
          "Animal Health",
           "Mechatronics Technology",
          "Irrigation and Drainage Technology",
          "Agricultural Mechanization Technology",
          "Electronics and Telecommunication Technology",
          "Automobile Technology",
          "	Technology in Electrical Technology",
          "	Wood Technology",
          "Applied Forestry",
          "Tourism Management",
          "Wildlife and Landscape Management Technology",
          "Manufacturing Technology",
          "Food technology",
          "Renewable Energy Technology"
        ],
        websites: 
        [
        { name:"Official website", location: "Kigali", url:"https://www.rp.ac.rw/"},
        {name: "Kitabi Campus", location: "Nyamagabe, Kitabi", url:" https://www.iprckitabi.rp.ac.rw/"},
        {name: "Gishari campus", location: " Rwamagana, Muhazi", url: " https://new.rp.ac.rw/college/gishari/"},
        {name: "Tumba campus", location: "Rulindo, Tumba", url: "https://new.rp.ac.rw/tumba/"},
        {name: " Ngoma campus", location:"Birenga, Rwanda", url: " https://new.rp.ac.rw/ngoma/" },
        {name: "Musanze", location: " Musanze", url: "https://new.rp.ac.rw/musanze/"},
        {name: "Karongi", location: "Karongi", url: "https://new.rp.ac.rw/karongi/"},
        {name: "Huye", location: " Huye", url: " https://new.rp.ac.rw/huye/"},
        {name: "Kigali", location: " Kigali, Kicukiro", url: "https://iprckigali.rp.ac.rw/"}
        ]
    },
     {
        id: "MIPC",
        name: "Muhabura Integrated Polytechnic College",
        shortDesc: "a rapidly expanding private technical higher education institution that blends hands-on engineering trades with professional service fields",
        semester: " 2-semester academic system per year",
        applicationsopen: " vary by intake",
        faculties: [ 
          "Information and communication technology",
          "Electical Technology",
          "Civil Engineering",
          "Travel and tourism management",
          "Hospitality mana"
        ],
        websites: 
        [
            {name: "Official website", location: "Musanze", url: "https://mipc.ac.rw/"}
        ]
    },
     {
        id: "KP",
        name: "Kibogora Polytechnic",
        shortDesc: "faith-based private higher education institution in Rwanda heavily focused on high-demand technical and community fields",
        semester: " two semester starts on : August and March",
        applicationsopen: " between August and September",
        faculties: [ 
         "Business & Social Sciences",
         "Medicine & Health",
         "Mathematics Education",
         "Medical Technology",
         "Science Education"
        ],
        websites: 
        [
            {name: "official website", location: "Western, Kirambo, Rwanda", url:"https://www.uniranks.com/"}
        ]
    },
     {
        id: "UTAB",
        name: "Byumba Polytechnic Institute",
        shortDesc: "The institution focuses heavily on practical education, hands-on learning, and community engagement",
        semester: " Three semester: September, January, and May ",
        applicationsopen: " rolling intakes throughout the year",
        faculties: [ 
          "Faculty of Education",
          "Faculty of SSMDS",
          "Faculty of FAEMRE",
          "Faculty of Science and Technology"
        ],
        websites: 
        [
           {name: "official website", location: "", url: "https://utab.ac.rw/"},
           {name: "Kiramuruzi campus", location: "Gatsibo", url:"https://utab.ac.rw/utab-kiramuruzi-facilitation-center-to-become-a-fully-accredited-campus/"},
           {name: "Byumba campus", location: "Byumba", url: "https://utab.ac.rw/about-us/"}
        ]
    },
     {
        id: "UTB",
        name: "University of Tourism, Technology, and Business studies",
        shortDesc: " fully accredited private university in Rwanda that specializes in hands-on, employment-driven education.",
        semester: " Three semester: September, January, and May",
        applicationsopen: "open in the months preceding the semester",
        faculties: [ 
           "Bachelor of Business Management (BBM)",
           "BSc Travel & Tourism Management",
           "BSc Hospitality Management",
           "BSc Information Technology (BIT)",
           "BSc Transport & Logistics Management",
           "BA Event Management"
        ],
        websites: 
        [
            {name: "official website", location: "", url: ""}
        ]
    },
     {
        id: "KC",
        name: "Kepler college",
        shortDesc: " one of the most innovative and highly regarded private higher education models in Rwanda, making it an exceptional option for American students or anyone looking for a non-traditional, employment-focused Bachelor’s degree.",
        semester: " four-term academic calendar",
        applicationsopen: " early spring (In April)",
        faculties: [ 
          "There in personal program which are:",
" Bachelor of Arts in Project Management",
"Bachelor of Science in Business Analytics",
          "There'a online programs which are: ",
          
"Bachelors of Arts in Management",
"Bachelor of Arts in Communications"

        ],
        websites: 
        [
            {name: "official website", location: "Kigali", url: "https://keplercollege.ac.rw/"}
        ]
    },
     {
        id: "OC",
        name: "Oklahoma Christian University",
        shortDesc: "Oklahoma does not offer in personal bachelor degree in Rwanda however you can go with online programs.", 
        applicationsopen: "applications are accepted year-round",
        faculties: [ 
         " Oklahoma Christian University (OC) offers a fully online 'Bachelor of Science in Business, Leadership & Technology (BLT)' "
        ],

        websites: 
        [
            {name: "official website", location:" Kigali, Kiyovu, located on KN 78 St", url: "https://www.oc.edu/admissions"}
        ]
    },
    {
        id: "UGHE",
        name: "University Of Global Health Equity",
        shortDesc: " This is an accelerated, integrated medical program designed to train future health leaders with a strong focus on global health equity", 
        applicationsopen: "late September or early October",
        faculties: [ 
         "Bachelor of Medicine",
         "Bachelor of Surgery"
        ],

        websites: 
        [
            {name: "official website", location:" Butaro, Burera District in the Northern Province", url: "https://ughe.org/"}
        ]
    },
{
        id: "RICA",
        name: "Rwanda Institute Equity for Conservation Agriculture",
        shortDesc: " RICA offers a three-year undergraduate program where students earn a Bachelor of Science in Conservation Agriculture", 
        applicationsopen: "late October or December",
        faculties: [ 
          "conservation agriculture and teaching students to be innovators and leaders"
        ],

        websites: 
        [
            {name: "official website", location:" Kigali", url: " https://www.rica.rw/"}
        ]
    },
{
        id: "UG",
        name: "University of Gitwe",
        shortDesc: "a private, non-profit higher education institution in the Southern Province of Rwanda", 
        applicationsopen: "vary depending on the specific program intake",
        faculties: [ 
        
        ],

        websites: 
        [
            {name: "official website", location:" Ruhango District, Bweramana", url: "https://home.uog.ac.rw/"}
        ]
    },

];

const listContainer = document.getElementById('university-list');
const detailsSection = document.getElementById('uni-details-section');

function loadUniversities() {
    listContainer.innerHTML = ''; 
    universities.forEach(uni => {
        const card = document.createElement('div');
        card.className = 'uni-card';
        card.innerHTML = `
            <h3>${uni.name}</h3>
            <p>${uni.shortDesc}</p>
            <small style="color: var(--primary); font-weight: bold;">Click to see programs & website →</small>
        `;
        card.addEventListener('click', () => showDetails(uni));
        listContainer.appendChild(card);
    });
}

function showDetails(uni) {
    document.getElementById('det-name').innerText = uni.name;
    document.getElementById('det-desc').innerText = uni.shortDesc;
    document.getElementById('det-semester').innerText = uni.semester;
    document.getElementById('det-apps').innerText = uni.applicationsOpen;

    const facultyUl = document.getElementById('det-faculties');
    facultyUl.innerHTML = '';
    
    if (uni.faculties && uni.faculties.length > 0) {
        uni.faculties.forEach(fac => {
            const li = document.createElement('li');
            li.innerText = fac;
            facultyUl.appendChild(li);
        });
    }

    const linkAnchor = document.getElementById('det-link');
    linkAnchor.style.display = 'none'; 
    
    const oldButtons = document.querySelectorAll('.dynamic-link-btn');
    oldButtons.forEach(btn => btn.remove());

    if (uni.websites && uni.websites.length > 0) {
        uni.websites.forEach(site => {
            const btn = document.createElement('a');
            btn.href = site.url;
            btn.target = "_blank";
            btn.className = "visit-btn dynamic-link-btn";
            btn.style.marginRight = "10px";
            btn.style.marginTop = "10px";
            btn.innerText = site.name;
            linkAnchor.parentNode.appendChild(btn);
        });
    }

    detailsSection.classList.remove('details-section-hidden');
    detailsSection.classList.add('active');
}

document.getElementById('close-btn').addEventListener('click', () => {
    detailsSection.classList.add('details-section-hidden');
    detailsSection.classList.remove('active');
});

loadUniversities();

function filterUniversities() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const cards = listContainer.querySelectorAll('.uni-card'); 

    cards.forEach(card => {
        const nameElement = card.querySelector('h3'); 
        
        if (nameElement) {
            const nameText = nameElement.textContent.toLowerCase();
            
            if (nameText.includes(query)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        }
    });
}
function loadShortcuts() {
    const shortcutsContainer = document.getElementById('university-shortcuts');
    if (!shortcutsContainer) return; 
    
    shortcutsContainer.innerHTML = ''; 

    universities.forEach(uni => {
        const btn = document.createElement('button');
        btn.className = 'shortcut-btn';

        btn.innerText = uni.id; 
        btn.addEventListener('click', () => showDetails(uni));
        
        shortcutsContainer.appendChild(btn);
    });
}
loadShortcuts();