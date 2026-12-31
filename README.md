 Simulador de BB84

Simulación del protocolo de reparto cuántico de claves **BB84** entre Alice y Bob. Hay una espía, Eve, que intercepta los qubits. Cuanto más intercepta, más sube el error (**QBER**), y si pasa del **11 %** la clave se descarta.

**Nota:** aquí el error se calcula con toda la clave porque es una simulación. En la realidad, Alice y Bob solo comparan una parte, y esos bits se descartan porque ya no son secretos.

## Qué hay en el repo

- `bb84_demo.ipynb`: el notebook en Python y Qiskit, explicado paso a paso.
- `index.html` y `static/`: versión web en JavaScript, con sliders.

## Versión web

Se puede probar en https://maddiesparta.github.io/bb84-qdk-simulator/

## Cómo ejecutar el notebook

Mejor usar un entorno virtual para no mezclar librerías.

```bash
python -m venv .venv
```

Actívalo:

```bash
source .venv/bin/activate      # Linux o Mac
.venv\Scripts\activate.bat     # Windows (CMD)
.venv\Scripts\Activate.ps1     # Windows (PowerShell)
```

Instala las librerías y ábrelo:

```bash
python -m pip install qiskit qiskit-aer matplotlib notebook ipywidgets
jupyter notebook bb84_demo.ipynb
```

Si sale `No module named pip`, usa `uv pip install` en vez de `python -m pip install`.

Dale a **Run → Run All Cells**