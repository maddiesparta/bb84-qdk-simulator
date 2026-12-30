# Simulador de BB84 (Python + Qiskit)

Un script sencillo que simula el protocolo de reparto cuántico de claves **BB84** entre Alice y Bob, añadiendo un espía (Eve) que intercepta los qubits.

La idea es ver en una gráfica cómo sube el error (**QBER**) cuando alguien intenta espiar la comunicación. Si el error pasa del **11 %**, la clave se descarta.

## Qué necesitas

```bash
pip install qiskit qiskit-aer matplotlib
```

## Cómo ejecutarlo

```bash
python bb84.py
```

Al ejecutarlo:
1. Muestra por terminal el resultado **sin espía** (`0%`) y **con espía** (`100%`).
2. Prueba distintos porcentajes de intercepción de Eve (del 0% al 100%).
3. Guarda la gráfica comparando la simulación con la teoría en `qber.png`.

## Resultado

![Gráfica QBER](qber.png)