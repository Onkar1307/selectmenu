let selected = document.querySelector('.selected');
let selecttext = document.getElementById('selecttext');
let options = document.querySelectorAll('.options'); 
let list = document.getElementById('list');

options.forEach(option => {
  option.addEventListener('click', function () {
   
    let text = this.querySelector('p').innerText;

    
    selecttext.innerText = text;

    
    list.classList.add('hide');
  });
});

selected.addEventListener('click', function () {
  list.classList.toggle('hide');
});
