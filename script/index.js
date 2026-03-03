const createElementSyn=(array)=>{
if(!array || array.length===0){
    return "<p>No Synonyms Found</p>";
    }
    const htmlELement=array.map((el)=>`<button class="btn btn-soft btn-primary">${el}</button>`);
    return htmlELement.join("");
}

const manageSpinner=(status)=>{
    if(status==true){
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
    }
    else{
        document.getElementById("spinner").classList.add("hidden");
        document.getElementById("word-container").classList.remove("hidden");
    }
}

const loadSeassion=()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res)=>res.json())
    .then((data)=>displayLession(data.data))
}

const removeActive=()=>{
    const lessonBtn=document.querySelectorAll(".activeBtn");
    lessonBtn.forEach(btn=>btn.classList.remove("active"));
}

const loadLevelWord=(id)=>{
    manageSpinner(true);
    const url=`https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then((res)=>res.json())
    .then((data)=>{
        const clickBtn=document.getElementById(`level-btn-${id}`);
        removeActive()
        clickBtn.classList.add("active");
        displayWord(data.data);
        manageSpinner(false);
    });
}

const loadWordDetails=async (id)=>{
    const url=`https://openapi.programming-hero.com/api/word/${id}`;
    const res=await fetch(url)
    const details=await res.json();
    displayDetails(details.data);
}



const displayDetails=(obg)=>{
    const detailsContainer=document.getElementById("info-show");
    detailsContainer.innerHTML=`
    <div class="border-2 rounded-lg p-6 border-[#EDF7FF] space-y-2.5">
                <h1 class="text-[#000000] font-semibold text-xl">${obg.word} (<span><i class="fa-solid fa-microphone-lines"></i></span>:${obg.pronunciation})</h1>
                <p class="text-2xl font-semibold">Meaning</p>
                <p class="text-2xl font-medium">${obg.meaning}</p>
                <h2 class="font-semibold text-2xl">Example</h2>
                <p>${obg.sentence}</p>
                <p>সমার্থক শব্দ গুলো</p>
                <div class="space-x-2">${createElementSyn(obg.synonyms)}
                </div>
            </div>
            <button class="btn btn-primary mt-6">Complete Learning</button>
    `
    document.getElementById("my_modal_1").showModal()
}

const displayWord=(word)=>{
    const wordContainer=document.getElementById("word-container");
    wordContainer.innerHTML="";
    if(word.length == 0){
        wordContainer.innerHTML=`
        <div class="text-center col-span-full">
            <div class="flex justify-center">
                <img class="flex justify-center" src="assets/alert-error.png" alt="alert">
            </div>
            <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="mt-3 font-bold text-xl">নেক্সট Lesson এ যান</h2>
        </div>
        `
    }

    word.forEach(element => {
       const card=document.createElement("div");
    card.innerHTML=`
    <div class="bg-white rounded-xl shadow-sm text-center px-12 py-14">
            <h2 class="font-bold text-xl mb-2">${element.word ? element.word : "not found"}</h2>
            <p class="mb-2">Meaning /Pronounciation</p>
            <div class="text-2xl font-bold">${element.meaning ? element.meaning : "not found"} / ${element.pronunciation ? element.pronunciation : "not found"}"</div>
            <div class="flex justify-between items-center mt-8">
                <button onclick="loadWordDetails(${element.id})" class="btn"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
    ` 
    wordContainer.appendChild(card);
    });
}

const displayLession=(lession)=>{
    const levelContainer=document.getElementById("level-container");
    levelContainer.innerHTML="";
    for(let level of lession){
        const div=document.createElement("div");
        div.innerHTML=`
        <button id="level-btn-${level.level_no}" onclick="loadLevelWord(${level.level_no})" class="btn btn-primary btn-outline activeBtn"><i class="fa-solid fa-book-open"></i>Lesson -${level.level_no}</button>
        `
        levelContainer.appendChild(div);
    }
}

loadSeassion()


document.getElementById("searchBtn").addEventListener('click',()=>{
    const inputvalue=document.getElementById("inputbox").value.trim().toLowerCase();
    document.getElementById("inputbox").value="";
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res)=>res.json())
    .then((data)=>{
        const allword=data.data;
        const filterWord=allword.filter((word)=>
            word.word.toLowerCase().includes(inputvalue)
        )
        displayWord(filterWord);
    })
})