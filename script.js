class Parallax {
  constructor(obj){
    this.clouds = document.querySelectorAll(obj.clouds)
    this.extraEl = document.querySelector(obj.extraEl)
    this.background = document.querySelector(obj.background)
    window.addEventListener('scroll', () => this.moveElements())
  }
  moveElements(){
    this.clouds.forEach(clouds => {
      let speed = clouds.getAttribute('data-speed')                                       
      clouds.style.transform = `translateX(${scrollY * speed}px)` 
    })
    this.extraEl.style.transform = `translateX(${scrollY * 1}px) translateY(${scrollY * 0.2}px)`
    this.background.style.objectPosition = `0 ${scrollY / 7}%`
  }
}

const parallax = new Parallax({
  clouds: '.header__cloud',
  extraEl: '.header__boat',
  background: '.header__fantasy'
})
// Text



class Text{
  constructor(obj){
    this.text = document.querySelector(obj)
    this.fullText = this.text.innerHTML
    this.text.innerHTML = ''
    this.str()
  }
  str(x = 0){
    this.text.innerHTML += this.fullText[x]
    x++ 
    if (x < this.fullText.length) {
      setTimeout(() => {
        this.str(x)
      }, 200);
    }
  }
}

const text = new Text('.header__title')


// scroll animation card
class Scroll {
  constructor(obj){
    this.section = document.querySelector(obj)
    window.addEventListener('scroll', () => this.fadeRightAnim(this.section, 2))
  }
  fadeRightAnim(section, coordinate){
    const fadeRight = section.querySelectorAll('.fade-right')
    fadeRight.forEach(fade => {
      const speed = fade.getAttribute('data-speed')
      fade.style.transition = speed +'ms'
                            
      if (scrollY >= (section.offsetTop - section.offsetHeight * coordinate)) {
        fade.classList.add('active')
      }else{
        fade.classList.remove('active')
      }
    })
 
  }
}

const scroll = new Scroll('.about')


class ParallaxMove {
  constructor(obj){
    this.moveEl = document.querySelectorAll(obj)
    window.addEventListener('mousemove', (e) =>{
      this.moveItem(e)
    })
  }
  moveItem(e){
    this.moveEl.forEach(item => {
      const speed = item.getAttribute('data-speed')
      const x = (innerWidth - e.pageX * speed) / 50
      const y = (innerWidth - e.pageY * speed) / 100
      item.style.transform = `translate(${x}px, ${y}px)`
    })
  }
}

const parallaxmove = new ParallaxMove('.parallax__ball')

class Timer{
  constructor(obj){
    this.timerNums = document.querySelectorAll(obj.timerNums)
    this.timerSection = document.querySelector(obj.timerSection)
    this.state = true
    
    window.addEventListener('scroll', () => this.scrollTimer())
  }
  scrollTimer(){
    if (this.state) {
      if ((scrollY + window.innerHeight) >= this.timerSection.offsetTop){
        this.timerSet()
        this.state = false
      }
    }
  }
  timerSet(){
    this.timerNums.forEach(nums => {
      const count = +nums.getAttribute('data-num')
      nums.innerHTML = 0
      function timer(k = 0) {
        nums.innerHTML = k
        k++
      if (k <= count){
        setTimeout(() => {
          timer(k)
        }, 5);
      }
      }
      timer()
    })  
  }
}

const timer = new Timer({
  timerNums: '.timer__num',
  timerSection: '.timer'
})

class Rotate3D{
  constructor(obj){
    this.card = document.querySelectorAll(obj)
    this.card.forEach(cards => {
      cards.addEventListener('mousemove', e => this.rotate(e, cards))
      cards.addEventListener('mouseout', e => this.rotate(cards))
    })
  }
  rotate(e, item){
    const cardItem = item.querySelector('.card__item')
    const halfHeight = cardItem.offsetHeight / 2
    cardItem.style.transform = `rotateX(${(halfHeight - e.offsetY) / 10}deg) rotateY(${-(halfHeight - e.offsetX) / 10}deg)`
  }
  rotateOut(item){
    const cardItem = item.querySelector('.card__item')
    cardItem.style.transform = `rotate(0)`
  }
}

const rotate3D = new Rotate3D('.card')


class Bubble{
  constructor(obj){
    this.bubble = document.querySelectorAll(obj)
    
    this.bubble.forEach(item => {
      item.addEventListener('mousemove', event => {
        this.bubbleShow(event, item) 
      })
    })
  }
  bubbleShow(e, item){
    const X = e.pageX - item.offsetLeft
    const Y = e.pageY - item.offsetTop
    
    const span = item.querySelector('span')
    
    span.style.left = `${X}px`
    span.style.top = `${Y}px`
  }
}
// item.offsetLeft - с левого края до самого элемента
// e.pageY = от верха до места куда было произведено событие
// item.offsetTop = от верха сайта до элемента

const bubble = new Bubble('.timer__btn')

const menu = document.querySelector('.header__menu')
const list = document.querySelector('.header__list')
const body = document.querySelector('body')

menu.addEventListener("click", () => {
  menu.classList.toggle('active')
  list.classList.toggle('active')
  body.classList.toggle('active')
})