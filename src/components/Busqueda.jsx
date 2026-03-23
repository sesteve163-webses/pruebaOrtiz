/*
----------------------------------------
EJERCICIO 2 - MOSTRAR / OCULTAR TEXTO
----------------------------------------

Objetivo:
Trabajar con estados booleanos y renderizado condicional.

Enunciado:
Crear un componente que:
- Tenga un botón que diga "Mostrar" o "Ocultar".
- Al pulsarlo:
  - Aparezca un texto.
  - Si se vuelve a pulsar, desaparezca.

Ejemplo de texto:
"Aprendiendo React con hooks"

Requisitos:
- Usar useState.
- Estado inicial booleano (true o false).
- Cambiar el texto del botón dinámicamente.
- Mostrar el texto de forma condicional.

Opcional:
- Cambiar el color del botón cuando el texto esté visible.

Conceptos a practicar:
- Estados booleanos
- Renderizado condicional (&& o ternario)
- Eventos onClick
*/

import { useState } from 'react';

export const Busqueda = () => {
    const [esVisible, setVisible] = useState(false);

    const CambioBoton = () => {setVisible(!esVisible)};

    return (
        <div>
            <button onClick={CambioBoton}>{esVisible ? 'Esconder' : 'Mostrar'}</button>
            <p>{esVisible ? 'Este texto esta siendo visible ahora mismo' : ""}</p>
        </div>
    );

}

export default Busqueda;

/*
========================================
CORRECCIÓN Y MEJORAS - EJERCICIO 2
========================================

1) Mejora recomendada (forma funcional del setter):

En lugar de:
    setVisible(!esVisible);

Es más seguro usar:
    setVisible(prev => !prev);

Motivo:
Cuando el nuevo estado depende del anterior,
la forma funcional evita posibles problemas
si React agrupa actualizaciones.

3) Mejora en el renderizado condicional:

En lugar de:
    <p>{esVisible ? 'Texto...' : ""}</p>

Es más idiomático en React usar:
    {esVisible && <p>Texto...</p>}

Ventajas:
- No renderiza un <p> vacío.
- Código más limpio.
- Patrón más común en proyectos reales.
*/