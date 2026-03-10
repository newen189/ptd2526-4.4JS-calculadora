function calcular(operacion){
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    let result ;

    switch(operacion){
        case 0:
            result = n1 + n2 ;
            break;

        case 1:
            result = n1 - n2;
            break;

        case 2:
            result = n1 * n2;
            break;

        case 3:
            result = n1 / n2;
            break;
    };

    document.getElementById("output").innerHTML = result ;
}

