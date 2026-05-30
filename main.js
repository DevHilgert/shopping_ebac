$(document).ready(function() {
    

    $('#carousel-imagens').slick({
        autoplay: true,
        arrows: false,
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    });

    var behavior = function (val) {
        return val.replace(/\D/g, '').length === 11 ? '(00) 00000-0000' : '(00) 0000-00009';
    },
    options = {
        onKeyPress: function (val, e, field, options) {
            field.mask(behavior.apply({}, arguments), options);
        }
    };
    
    $('#telefone').mask(behavior, options);
    $('#cpf').mask('000.000.000-00', {reverse: true});
    $('#cep').mask('00000-000');


    // 3. Validação do Formulário (jQuery Validate)
    $('#form-cadastro').validate({
        rules: {
            nome: {
                required: true,
                minlength: 3
            },
            email: {
                required: true,
                email: true
            },
            telefone: {
                required: true,
                minlength: 14 // Garante o preenchimento mínimo do DDD + número
            },
            cpf: {
                required: true,
                minlength: 14
            },
            cep: {
                required: true,
                minlength: 9
            },
            endereco: {
                required: true
            }
        },
        messages: {
            nome: {
                required: "Por favor, insira seu nome completo.",
                minlength: "O nome deve conter pelo menos 3 caracteres."
            },
            email: {
                required: "Precisamos do seu e-mail para contato.",
                email: "Por favor, insira um e-mail válido."
            },
            telefone: "Por favor, insira um telefone válido.",
            cpf: "O campo CPF é obrigatório.",
            cep: "O campo CEP é obrigatório.",
            endereco: "Por favor, informe seu endereço completo."
        },
        submitHandler: function(form) {
            // Executado somente quando todo o formulário for válido
            alert("Cadastro realizado com sucesso! Seu pedido está sendo processado.");
            form.reset(); // Limpa os campos após o envio com sucesso
        },
        invalidHandler: function(evento, validador) {
            var camposIncorretos = validador.numberOfInvalids();
            if (camposIncorretos) {
                alert(`Existem ${camposIncorretos} campos incorretos ou vazios. Por favor, verifique-os.`);
            }
        }
    });
});