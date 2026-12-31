# Simulador de BB84 (Python + Qiskit)

Simulación del protocolo de reparto cuántico de claves **BB84** entre Alice y Bob. Hay una espía, Eve, que intercepta los qubits.

![Gráfica QBER](qber.png)

La gráfica muestra cómo sube el error (**QBER**) cuanto más intercepta Eve. Si pasa del **11 %**, la clave se descarta.

**Nota:** aquí el error se calcula con toda la clave porque es una simulación. En la realidad, Alice y Bob solo comparan una parte, y esos bits se descartan porque ya no son secretos.

## Qué hay en el repo

- `bb84.py`: el script solo, sin explicaciones. Genera la gráfica.
- `bb84_demo.ipynb`: el notebook explicado paso a paso, con un ejemplo interactivo.
- `index.html` y `static/`: versión web en JavaScript, con sliders.

## Versión web

Se puede probar en https://maddiesparta.github.io/bb84-qdk-simulator/

También se puede abrir `index.html` en el navegador, sin instalar nada.

## Qué necesitas para Python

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

Instala las librerías:

```bash
python -m pip install qiskit qiskit-aer matplotlib
```

Para el notebook, además:

```bash
python -m pip install notebook ipywidgets
```

Si sale `No module named pip` (por ejemplo, si el venv se creó con `uv`), usa `uv pip install` en vez de `python -m pip install`.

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
jupyter notebook bb84_demo.ipynb
```

Se abre en el navegador. Dale a **Run → Run All Cells** para que funcionen los desplegables. Para cerrarlo, **Ctrl + C** en la terminal.
