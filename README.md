# BB84

Simulación del BB84, un protocolo para que Alice y Bob compartan una clave usando qubits. Eve intenta espiar, y cuantos más qubits intercepta más errores aparecen. Si el error (QBER) pasa del 11 %, se tira la clave.

Aquí calculo el error con toda la clave porque es una simulación. En la vida real solo se compara una parte y esos bits se descartan.

## Qué hay

- `bb84_demo.ipynb`: el notebook con Qiskit, explicado paso a paso.
- `index.html` y `static/`: lo mismo en una web con sliders (en JavaScript).

La web está aquí: https://maddiesparta.github.io/bb84-qdk-simulator/

## Para usar el notebook

Hace falta instalar esto (mejor dentro de un venv):

```bash
pip install qiskit qiskit-aer matplotlib notebook ipywidgets
```

Luego se abre con `jupyter notebook bb84_demo.ipynb` y se le da a **Run All Cells**.
