const title = document.querySelector('.title');
const items = document.querySelectorAll('.item');
const learnLink = document.querySelector('#learnLink');

document.querySelector('.btnTitle').addEventListener('click',()=>{
  title.textContent = 'Top-Rated Products';
});
document.querySelector('.btnLink').addEventListener('click',()=>{
  learnLink.setAttribute('href','https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model');
  learnLink.textContent = 'DOM docs on MDN';
});
document.querySelector('.btnHighlight').addEventListener('click',()=>{
  items.forEach(el => {
    const price = parseFloat(el.dataset.price);
    el.classList.toggle('expensive', price > 50);
    });
});