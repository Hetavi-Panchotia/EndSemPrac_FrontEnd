var image = document.querySelector('.image')
var btn = document.querySelector('.btn')
var count = 1;

function onClick(){
    count++;
    if(count%2==0){
        image.style.display = 'none'
        sessionStorage.setItem('visibilitySate',count)
    }
    else{
        image.style.display = 'block'
        sessionStorage.setItem('visibilitySate',count)
    }
}

function onLoad(){
    count = sessionStorage.getItem('visiblitySate')
    if(count%2==0){
        image.style.display = 'none'
    }
    else{
        image.style.display = 'block'
    }
}

onLoad()

btn.addEventListener('click',onClick);