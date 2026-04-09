$(document).ready(function() {
  // Máscaras
    $('#cpf').mask('000.000.000-00');

    // Validação customizada de CPF
    $.validator.addMethod("cpfValido", function (value) {
        value = value.replace(/[^\d]+/g, '');
        if (value.length !== 11) return false;
        if (/^(\d)\1{10}$/.test(value)) return false;

        let soma = 0;
        for (let i = 0; i < 9; i++) soma += parseInt(value[i]) * (10 - i);
        let resto = (soma * 10) % 11;
        if (resto === 10 || resto === 11) resto = 0;
        if (resto !== parseInt(value[9])) return false;

        soma = 0;
        for (let i = 0; i < 10; i++) soma += parseInt(value[i]) * (11 - i);
        resto = (soma * 10) % 11;
        if (resto === 10 || resto === 11) resto = 0;
        if (resto !== parseInt(value[10])) return false;

        return true;
    }, "CPF inválido");
    
        $('#telefone').mask('(00) 00000-0000');





$("#formCurriculo").validate({
    debug: true,
    rules: {

        txtnome: {
            required: true,
            minlength: 5,
            maxlength: 100
        },

        txtemail: {
            required: true,
            email: true
        },

        txtidade: {
            required: true,
            min: 18,
            max: 65
        },

       telefone: {
                required: true,
                minlength: 15 // Garante que todos os campos da máscara foram preenchidos
            },

        cpf: { required: true, minlength: 14 },

        txtarea: {
            required: true,
            minlength: 2
        },

        txtexperiencia: {
            required: true,
            minlength: 20
        },

        txtsenha: {
            minlength: 6,
            required: true
        },

        txtconfirmar: { 
                equalTo: "#txtsenha" // Agora usando o ID correto txtsenha
        }
    },

    messages: {

        txtnome: {
            required: "Nome requerido",
            minlength: "Mínimo 5 caracteres",
            maxlength: "Máximo 100 caracteres"
        },

        txtemail: {
            required: "E-mail requerido",
            email: "Formato inválido de email"
        },

        txtidade: {
            required: "Idade requerida",
            min: "Valor mínimo: 18",
            max: "Valor máximo: 65"
        },

       telefone: {
                required: "Telefone é obrigatório",
                minlength: "Informe o telefone completo"
            },

            cpf: {
           required: "O CPF é obrigatório",
           minlength: "Digite o CPF completo"
                 },
        txtarea: {
            required: "Digite a área de interesse",
            minlength: "Digite pelo menos 2 caracteres"
        },

        txtexperiencia: {
            required: "Descreva sua experiência",
            minlength: "Mínimo 20 caracteres"
        },

        txtsenha: {
            required: "Digite uma senha",
            minlength: "Mínimo 6 caracteres"
        },

        txtconfirmar: {
            equalTo: "As senhas não coincidem"
        }
        },
    
        errorElement: "span",
        errorClass: "error",
        highlight: function (element) {
            $(element).addClass("is-invalid");
        },
        unhighlight: function (element) {
            $(element).removeClass("is-invalid");

        }
});
    

    // Ao enviar o formulário
    $("#formCurriculo").submit(function (e) {
        if ($(this).valid()) {
            alert("Currículo enviado com sucesso!");
            this.reset(); // limpa o formulário
        }
    });
});


