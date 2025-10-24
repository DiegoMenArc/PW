user_nome = '';
user_email = '';
user_cpf = '';

user_card = {
    number: '',
    cvv: '',
    val: ''
};



function confirmOrder() {
    user_nome = document.getElementById('nome').value;
    user_email = document.getElementById('email').value;
    user_cpf = document.getElementById('cpf').value;
    user_card.number = document.getElementById('card_number').value;
    user_card.cvv = document.getElementById('card_cvv').value;
    user_card.val = document.getElementById('card_validity').value;

    document.getElementById('status').innerHTML = 'Pedido confirmado para ' + user_nome + ' com email ' + user_email;
}

