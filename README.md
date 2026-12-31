# Simulador de BB84

Simulación del protocolo cuántico BB84, que permite a Alice y Bob compartir una clave secreta. Una espía, Eve, intercepta los qubits: cuantos más intercepta, más sube el error (QBER). Si supera el 11 %, la clave se descarta.

En esta simulación el error se calcula con toda la clave. En la práctica solo se compara una parte, y esos bits se descartan.

## Contenido

- `bb84_demo.ipynb`: notebook en Python y Qiskit con la explicación paso a paso.
- `index.html` y `static/`: versión web en JavaScript, con sliders.

La versión web se puede probar en https://maddiesparta.github.io/bb84-qdk-simulator/

## Cómo ejecutar el notebook

Se recomienda usar un entorno virtual. Las librerías necesarias se instalan con:

```bash
pip install qiskit qiskit-aer matplotlib notebook ipywidgets
```

Después se abre con `jupyter notebook bb84_demo.ipynb` y se ejecuta con **Run All Cells**.
