document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const name = button.getAttribute('data-name');
    const price = Number(button.getAttribute('data-price'));
    console.log('Clicked add-to-cart:', name, price);

    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem('cart')) || [];
    } catch (e) {
      console.error('Error reading cart from localStorage:', e);
    }

    const index = cart.findIndex(item => item.name === name);
    if(index > -1) {
      cart[index].quantity += 1;
    } else {
      cart.push({name, price, quantity:1});
    }

    try {
      localStorage.setItem('cart', JSON.stringify(cart));
      console.log('Cart saved:', cart);
      alert(`${name} added to cart.`); // This shows popup
    } catch (e) {
      console.error('Error saving cart to localStorage:', e);
    }
  });
});
