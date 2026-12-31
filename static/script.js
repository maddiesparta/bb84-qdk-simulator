var curva = []

function bit_al_azar() {
    return Math.random() < 0.5 ? 0 : 1
}

function base_al_azar() {
    return Math.random() < 0.5 ? "Z" : "X"
}

// Misma base: sale el bit correcto. Distinta base: sale al azar
function enviar_qubit(bit, base_envio, base_medida) {
    if (base_envio == base_medida) {
        return bit
    }
    return bit_al_azar()
}

function bb84(n, prob_eve) {
    var guardados = 0
    var errores = 0
    var sabidos = 0
    var primeros = []

    for (var i = 0; i < n; i++) {
        var bit = bit_al_azar()
        var base_alice = base_al_azar()
        var base_bob = base_al_azar()
        var base_eve = "-"
        var bit_bob

        if (Math.random() < prob_eve) {
            base_eve = base_al_azar()
            var bit_eve = enviar_qubit(bit, base_alice, base_eve)
            bit_bob = enviar_qubit(bit_eve, base_eve, base_bob)
        } else {
            bit_bob = enviar_qubit(bit, base_alice, base_bob)
        }

        if (base_alice == base_bob) {
            guardados++
            if (bit != bit_bob) errores++
            if (base_eve == base_alice) sabidos++
        }

        if (i < 16) {
            primeros.push([bit, base_alice, base_eve, base_bob, bit_bob])
        }
    }

    return {
        guardados: guardados,
        qber: errores / guardados * 100,
        sabe_eve: sabidos / guardados * 100,
        primeros: primeros
    }
}

function x(p) {
    return 40 + p * 3.8
}

function y(q) {
    return 225 - q * 7
}

function calcular_curva() {
    var n = Number(document.getElementById("n").value)
    curva = []
    for (var p = 0; p <= 100; p += 10) {
        curva.push(x(p) + "," + y(bb84(n, p / 100).qber))
    }
}

function pintar_grafica(p, qber) {
    var svg = ""
    for (var q = 0; q <= 30; q += 10) {
        svg += '<text x="5" y="' + (y(q) + 4) + '">' + q + '%</text>'
    }
    for (var i = 0; i <= 100; i += 25) {
        svg += '<text x="' + (x(i) - 10) + '" y="248">' + i + '%</text>'
    }
    svg += '<line x1="40" y1="' + y(0) + '" x2="420" y2="' + y(0) + '" stroke="#999"/>'
    svg += '<line x1="40" y1="' + y(11) + '" x2="420" y2="' + y(11) + '" stroke="red"/>'
    svg += '<line x1="40" y1="' + y(0) + '" x2="420" y2="' + y(25) + '" stroke="orange" stroke-dasharray="5"/>'
    svg += '<polyline points="' + curva.join(" ") + '" fill="none" stroke="#009FBC" stroke-width="2"/>'
    svg += '<circle cx="' + x(p) + '" cy="' + y(qber) + '" r="5"/>'
    document.getElementById("grafica").innerHTML = svg
}

function pintar_tabla(primeros) {
    var nombres = ["Bit Alice", "Base Alice", "Base Eve", "Base Bob", "Bit Bob"]
    var html = ""
    for (var f = 0; f < nombres.length; f++) {
        html += "<tr><th>" + nombres[f] + "</th>"
        for (const q of primeros) {
            var clase = ""
            if (q[1] != q[3]) clase = "descartado"
            else if (f == 4 && q[0] != q[4]) clase = "error"
            html += '<td class="' + clase + '">' + q[f] + "</td>"
        }
        html += "</tr>"
    }
    document.getElementById("tabla").innerHTML = html
}

function actualizar() {
    var p = Number(document.getElementById("prob_eve").value)
    var n = Number(document.getElementById("n").value)
    var r = bb84(n, p / 100)

    document.getElementById("texto_eve").textContent = p + " %"
    document.getElementById("texto_n").textContent = n

    var resultado = document.getElementById("resultado")
    if (r.qber > 11) {
        resultado.textContent = "QBER: " + r.qber.toFixed(1) + " % -> se descarta la clave"
        resultado.className = "mal"
    } else {
        resultado.textContent = "QBER: " + r.qber.toFixed(1) + " % -> se acepta la clave"
        resultado.className = "bien"
    }
    document.getElementById("detalle").textContent = "Bits guardados: " + r.guardados +
        ". Eve sabe seguro el " + r.sabe_eve.toFixed(1) + " % de ellos."

    pintar_tabla(r.primeros)
    pintar_grafica(p, r.qber)
}

function un_qubit() {
    var bit = document.getElementById("bit").value
    var base_alice = document.getElementById("base_alice").value
    var base_bob = document.getElementById("base_bob").value
    var texto = "Bob usa otra base: le sale 0 o 1 al azar."
    if (base_alice == base_bob) {
        texto = "Misma base: a Bob le sale " + bit + " seguro."
    }
    document.getElementById("un_qubit").textContent = texto
}

function todo() {
    calcular_curva()
    actualizar()
}

document.getElementById("prob_eve").oninput = actualizar
document.getElementById("n").oninput = todo
document.getElementById("repetir").onclick = todo
document.getElementById("bit").onchange = un_qubit
document.getElementById("base_alice").onchange = un_qubit
document.getElementById("base_bob").onchange = un_qubit

todo()
un_qubit()
