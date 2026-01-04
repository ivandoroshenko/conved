// element which needs to be scrolled to
var element = document.querySelector("#about");


// smooth scroll to element and align it at the bottom
element.scrollIntoView({ behavior: 'smooth', block: 'start'});

let nav = document.querySelectorAll('nav ul'); // получили навигации

nav.forEach(function(item){ //перебрали навигации
    let anchors = item.querySelectorAll('a'); //получили ссылки
    for(let i = 0; i < anchors.length; i++) { //перебор ссылок
        let anchor = anchors[i]; // n-ная ссылка

        anchor.addEventListener('click', function(event){ //навешиваем событие клик
            event.preventDefault(); //отключаем стандартное поведение ссылок
            
            let href = anchor.href; // вытягиваем атрибут href
            let hrefHash = href.substr(href.indexOf('#')); //берем подстроку начиная с "#"
            let target;  //обьявляем целевую переменную

            if(href.indexOf('#') != -1) { //если присутствует #
                target = document.querySelector(hrefHash); //присваиваем переменной target элемент с id hrefHash
            }
            target.scrollIntoView({ behavior: 'smooth', block: 'start'}); //плавный скролл
        });
    }
});

let slider = document.querySelector('#slides_container');
let clients = document.querySelector('#clients');
let slides = clients.querySelectorAll('.house_slide');

slides.forEach(function(item){
    let src = './build/img/house_full1.png';
    let slide = document.createElement('div');
    let img = document.createElement('img');
    let number = document.createElement('span');
    number.innerText = item.dataset.index;
    slide.className = 'house_slider_img';
    slide.dataset.index = item.dataset.index;
    img.src = src;
    slide.appendChild(img);
    slide.appendChild(number);
    slider.appendChild(slide);
});

clients.addEventListener('click', function(event){
    let target = event.target;
    let dataIndex;
    
    if(target.closest('.house_slide')) {
        dataIndex = target.closest('.house_slide').dataset.index;
        enableSlider(dataIndex);
    }
    
});


function enableSlider(index) {
    console.log('slider', index);
    let popupSlider = document.querySelector('.house_slider');
    let sliderClose = popupSlider.querySelector('.cross');
    let firstSlide = popupSlider.querySelector('.house_slider_img');

    popupSlider.style.display = 'block';
    // add overlay
    // document.body.style.overflow = 'hidden;
    // classList.add('class') !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    var dataShow = index;
    popupSlider.dataset.show = dataShow;
    if(dataShow > 0) {
        console.log('-' + (100 * dataShow) + '%')
        firstSlide.style.marginLeft = '-' + 100 * dataShow + '%';
    }
    sliderClose.addEventListener('click', disableSlider);
    sliderClose.removeEventListener('click');
};

function disableSlider() {
    let popupSlider = document.querySelector('.house_slider');
    popupSlider.style.display = 'none';
}


// объявление функции
// function name() {

// }

// name();

// прописывается внутри события (forEach, click)
// (function(){

// });

// вызывает на месте
// (function(){})();

