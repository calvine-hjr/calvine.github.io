function toggleMenu() {
    let menu = document.getElementById('site-nav');
    let button = document.getElementById('menuButton');
    if (menu.classList.contains('open')) {
        menu.classList.remove('open');
        button.textContent = 'Menu ☰';
        button.setAttribute('aria-expanded', 'false');
    } else {
        menu.classList.add('open');
        button.textContent = 'Close ×';
        button.setAttribute('aria-expanded', 'true');
    }
}

function useLocalPhoto(image, file) {
    image.onerror = null;
    image.src = file;
    image.alt = 'Illustration of the lounge offerings';
}

function filterProducts(category) {
    let products = ['books', 'cafe', 'space'];
    for (let i = 0; i < products.length; i++) {
        let product = document.getElementById(products[i] + 'Product');
        product.hidden = category != 'all' && category != products[i];
    }
    let buttons = document.getElementsByClassName('filter');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
        buttons[i].setAttribute('aria-pressed', 'false');
    }
    let selected = document.getElementById(category + 'Button');
    selected.classList.add('active');
    selected.setAttribute('aria-pressed', 'true');
}

function showPhoto(button, caption) {
    let photo = button.getElementsByTagName('img')[0];
    document.getElementById('largePhoto').src = photo.src;
    document.getElementById('largePhoto').alt = caption;
    document.getElementById('photoCaption').textContent = caption;
    document.getElementById('lightbox').showModal();
}

function closePhoto() {
    document.getElementById('lightbox').close();
}

function prepareMessage(event) {
    event.preventDefault();
    let inquiry = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        topic: document.getElementById('topic').value,
        message: document.getElementById('message').value
    };
    let text = 'Hello NB Lounge!\n\n' + inquiry.message +
        '\n\nTopic: ' + inquiry.topic + '\nFrom: ' + inquiry.name;
    if (inquiry.email != '') {
        text += '\nEmail: ' + inquiry.email;
    }
    document.getElementById('draft').value = text;
    document.getElementById('prepared').hidden = false;
    document.getElementById('copy-status').textContent = '';
}

function selectMessage() {
    let draft = document.getElementById('draft');
    draft.focus();
    draft.select();
    document.getElementById('copy-status').textContent = 'Message selected. Press Ctrl+C or use your device’s copy option.';
}
