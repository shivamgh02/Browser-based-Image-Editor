let filters ={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    hue:{
        value:0,
        min:0,
        max:360,
        unit:"deg",
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px",
    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%",
    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    }
}
const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-Input");
const canvasCtx = imageCanvas.getContext("2d");
const restButton = document.querySelector("#reset-Btn");
const downloadButton = document.querySelector("#download-btn");
const presetsContainer = document.querySelector(".presets");
let file = null;
let image = null


const filtersContainer = document.querySelector (".filters");

function createFilterElement(name, unit ="%", value, min, max){
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input", (event) =>{
        filters[name].value = input.value;
        applyFilters();
    })

    return div;
}

function createFilters(){

Object.keys(filters).forEach(key =>{
   const filterElement = createFilterElement(key, filters[key].unit,filters[key].value, filters[key].min, filters[key].max);
    filtersContainer.appendChild(filterElement);
})

}

createFilters();

  imgInput.addEventListener("change",(event) =>{
   const file = event.target.files[0];
   const imagePlaceholder =document.querySelector(".placeholder");
   imageCanvas.style.display = "block";
   imagePlaceholder.style.display = "none";
   
   const img = new Image(); 
   img.src = URL.createObjectURL(file);

   img.onload = ()  => {
    image = img;
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
}
 

})

function applyFilters(){
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    canvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hue.value}${filters.hue.unit}) 
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `.trim();
    canvasCtx.drawImage(image, 0, 0);

}

restButton.addEventListener("click", () =>{
    filters ={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    hue:{
        value:0,
        min:0,
        max:360,
        unit:"deg",
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px",
    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%",
    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    }
}
applyFilters();

filtersContainer.innerHTML="";
createFilters();
})

downloadButton.addEventListener("click", () =>{
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();   
})

const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hue: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    drama: {
        brightness: 85,
        contrast: 150,
        saturation: 120,
        hue: 0,
        blur: 0,
        grayscale: 0,
        sepia: 15,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 110,
        contrast: 85,
        saturation: 75,
        hue: 15,
        blur: 0,
        grayscale: 25,
        sepia: 65,
        opacity: 100,
        invert: 0
    },

    cinematic: {
        brightness: 90,
        contrast: 135,
        saturation: 110,
        hue: -15,
        blur: 0,
        grayscale: 0,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    bw: {
        brightness: 100,
        contrast: 130,
        saturation: 0,
        hue: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    old: {
        brightness: 105,
        contrast: 80,
        saturation: 70,
        hue: 10,
        blur: 1,
        grayscale: 35,
        sepia: 55,
        opacity: 95,
        invert: 0
    },

    aesthetic: {
        brightness: 120,
        contrast: 95,
        saturation: 125,
        hue: 25,
        blur: 0,
        grayscale: 10,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    retro: {
        brightness: 110,
        contrast: 90,
        saturation: 85,
        hue: 5,
        blur: 0,
        grayscale: 20,
        sepia: 70,
        opacity: 100,
        invert: 0
    },

    cool: {
        brightness: 100,
        contrast: 110,
        saturation: 110,
        hue: 180,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warm: {
        brightness: 105,
        contrast: 105,
        saturation: 115,
        hue: 20,
        blur: 0,
        grayscale: 0,
        sepia: 30,
        opacity: 100,
        invert: 0
    },

    fade: {
        brightness: 110,
        contrast: 70,
        saturation: 80,
        hue: 0,
        blur: 0,
        grayscale: 10,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    dreamy: {
        brightness: 120,
        contrast: 85,
        saturation: 110,
        hue: 30,
        blur: 2,
        grayscale: 5,
        sepia: 25,
        opacity: 100,
        invert: 0
    },

    noir: {
        brightness: 90,
        contrast: 160,
        saturation: 0,
        hue: 0,
        blur: 0,
        grayscale: 100,
        sepia: 10,
        opacity: 100,
        invert: 0
    }
};





Object.keys(presets).forEach(presetName =>{
    const presetButton = document.createElement("button");
    presetButton.classList.add("btn");
    presetButton.innerText = presetName;
    presetsContainer.appendChild(presetButton);

    presetButton.addEventListener("click", () =>{
        const preset = presets[presetName];

        Object.keys(preset).forEach(filterName =>{
            filters[filterName].value = preset[filterName]; 
    })
    applyFilters();

    filtersContainer.innerHTML="";
    createFilters();

})
})