//efectivo, qr, transferencia, tarjeta
function procesarPago(tipo, monto) {
    if(tipo === 'efectivo') {
        console.log("Procesando pago en efectivo de " + monto);
    }
    else if(tipo === 'qr') {
        console.log("Procesando pago con QR de " + monto);
    }
    else if(tipo === 'transferencia') {
        console.log("Procesando pago por transferencia de " + monto);
    }
    else {
        console.log("Procesando pago con tarjeta de " + monto);
    }
    
}
//ocupar stragegy pattern para procesar pagos

// Estrategias de pago
const pagoEfectivo = {
    procesar(monto) {
        console.log("Procesando pago en efectivo de " + monto);
    }
};

const pagoQR = {
    procesar(monto) {
        console.log("Procesando pago con QR de " + monto);
    }
};

const pagoTransferencia = {
    procesar(monto) {
        console.log("Procesando pago por transferencia de " + monto);
    }
};

const pagoTarjeta = {
    procesar(monto) {
        console.log("Procesando pago con tarjeta de " + monto);
    }
};

// Contexto: selecciona la estrategia
function procesarPago(estrategia, monto) {
    estrategia.procesar(monto);
}

// Ejemplos de uso
procesarPago(pagoEfectivo, 100);
procesarPago(pagoQR, 200);
procesarPago(pagoTransferencia, 300);
procesarPago(pagoTarjeta, 400);
