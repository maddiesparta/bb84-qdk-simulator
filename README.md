# Simulador de BB84 (Python + Qiskit)

Simulación del protocolo de reparto cuántico de claves **BB84** entre Alice y Bob. Hay una espía, Eve, que intercepta los qubits.

![Gráfica QBER](qber.png)

La gráfica muestra cómo sube el error (**QBER**) cuanto más intercepta Eve. Si pasa del **11 %**, la clave se descarta.

## Qué hay en el repo

- `bb84.py`: el script solo, sin explicaciones. Genera la gráfica.
- `demo.ipynb`: el notebook explicado paso a paso, con un ejemplo interactivo.

## Qué necesitas

```bash
pip install qiskit qiskit-aer matplotlib
```

Para el notebook, además:

```bash
pip install notebook ipywidgets
```

## Cómo ejecutarlo

El script:

```bash
python bb84.py
```

1. Muestra el resultado sin espía (0 %) y con espía (100 %).
2. Prueba distintos porcentajes de intercepción.
3. Guarda la gráfica en `qber.png`.

El notebook:

```bash
jupyter notebook demo.ipynb
```
