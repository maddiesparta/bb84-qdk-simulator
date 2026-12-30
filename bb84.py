import random
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator


#Por encima del 11% de errores se descarta la clave
UMBRAL = 0.11

def preparar (bit,base):
    qc = QuantumCircuit(1,1)
    if bit:
        qc.x(0)
    if base:
        qc.h(0)
    return qc

def medir(qc, base, sim):
    
    qc = qc.copy()
    if base:
        qc.h(0)
    qc.measure(0, 0)
    resultado = sim.run(qc, shots=1, memory=True).result()
    return int(resultado.get_memory()[0])

def bb84(n, prob_espia=0.0, semilla=None):
   
    rng = random.Random(semilla)
    sim = AerSimulator(seed_simulator=semilla)
    clave_a, clave_b = [], []

    for _ in range(n):
        bit_a, base_a = rng.getrandbits(1), rng.getrandbits(1)
        qc = preparar(bit_a, base_a)

        if rng.random() < prob_espia:
            
            base_e = rng.getrandbits(1)
            sim.set_options(seed_simulator=rng.getrandbits(30))
            qc = preparar(medir(qc, base_e, sim), base_e)

        base_b = rng.getrandbits(1)
        sim.set_options(seed_simulator=rng.getrandbits(30))
        bit_b = medir(qc, base_b, sim)

        
        if base_a == base_b:
            clave_a.append(bit_a)
            clave_b.append(bit_b)

    errores = sum(a != b for a, b in zip(clave_a, clave_b))
    # QBER calculado con toda la clave (en la realidad se sacrifica una muestra)
    qber = errores / len(clave_a) if clave_a else 0.0
    return len(clave_a), qber



def main():
    n = 1000
    for nombre, p in [("Sin espía", 0.0), ("Con espía", 1.0)]:
        longitud, qber = bb84(n, p, semilla=42)
        estado = "rechazada" if qber > UMBRAL else "clave aceptada"
        print(f"{nombre}: {longitud} bits cribados, QBER = {qber:.1%} ( {estado} )")

    probs = [i / 10 for i in range(11)]
    qbers = [bb84(n, p, semilla=100 + i)[1] * 100 for i, p in enumerate(probs)]

    plt.plot([p * 100 for p in probs], qbers, "o-", label="Simulación")
    plt.plot([0, 100], [0, 25], "--", label="Teoría (25 % x fracción)")
    plt.axhline(UMBRAL * 100, color="red", label="Umbral 11 %")
    plt.xlabel("Qubits interceptados por Eve (%)")
    plt.ylabel("Tasa de error QBER (%)")
    plt.title("BB84: el espía deja huella")
    plt.legend()
    plt.savefig("qber.png", dpi=150)
    print("Gráfica guardada en qber.png")


if __name__ == "__main__":
    main()