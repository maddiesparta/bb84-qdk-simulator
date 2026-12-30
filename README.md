# Simulador de BB84 (Python + Qiskit)

Simulación del protocolo de reparto cuántico de claves **BB84** entre Alice y Bob. Hay una espía, Eve, que intercepta los qubits.

![Gráfica QBER](qber.png)

La gráfica muestra cómo sube el error (**QBER**) cuanto más intercepta Eve. Si pasa del **11 %**, la clave se descarta.

## Qué hay en el repo

- `bb84.py`: el script solo, sin explicaciones. Genera la gráfica.
- `demo.ipynb`: el notebook explicado paso a paso, con un ejemplo interactivo.

## Qué necesitas

Mejor usar un entorno virtual para no mezclar librerías.

```bash
python -m venv .venv
```

Actívalo en Linux o Mac:

```bash
source .venv/bin/activate
```

En Windows (CMD):

```bat
.venv\Scripts\activate.bat
```

En Windows (PowerShell):

```powershell
.venv\Scripts\Activate.ps1
```

Instala las librerías:

```bash
python -m pip install qiskit qiskit-aer matplotlib notebook ipywidgets
```

Si sale `No module named pip`, el venv no tiene pip. Pasa por ejemplo si se creó con `uv`. Entonces:

```bash
uv pip install qiskit qiskit-aer matplotlib notebook ipywidgets
```

Si no tienes `uv`, ejecuta `python -m ensurepip` y repite la instalación.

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
