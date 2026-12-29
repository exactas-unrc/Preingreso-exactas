# Manos a la obra

## Conocemos los polinomios

**Objetivo:** reconocer y caracterizar polinomios.

### Recordamos y aprendemos

> [!NOTE|label:Definición]
> Un polinomio es una expresión algebraica de la forma:
>
> $$P(x)=a_nx^n+a_{n-1}x^{n-1}+a_{n-2}x^{n-2}+\cdots+a_1x+a_0$$
>
> Donde:
>
> - $a_0, \ldots, a_n$ son los **coeficientes** del polinomio y son números reales.
> - $a_n$ es el **coeficiente principal**: acompaña a la $x$ que está elevada al mayor exponente (si el exponente es $1$, no se escribe).
> - $a_0$ es el **término independiente**: es el que no aparece multiplicado por la variable.
> - Los exponentes de la variable $x$ son números naturales o cero.

#### Clasificación de polinomios

- **Polinomio nulo:** sus coeficientes son ceros y no tiene grado. Ejemplo: $O(x)=0$
- **Monomio:** tiene un solo término. Ejemplos: $P(x)=3x^4$ y $M(x)=\frac{1}{5}x^7$
- **Binomio:** tiene dos términos. Ejemplos: $N(x)=3x^3-1$ y $T(x)=\frac{1}{2}x^2+5x$
- **Trinomio:** tiene tres términos. Ejemplos: $R(x)=x^2-3x+5$ y $S(x)=4x^5+\frac{2}{5}x^2-2$
- **Cuatrinomio:** tiene cuatro términos. Ejemplo: $Z(x)=5x^4+2x^2-x+10$

> [!TIP|label:Para recordar]
> - Un **polinomio** está formado por la suma de monomios, que son sus **términos**.
> - Un polinomio es **reducido** cuando no tiene monomios semejantes.
> - El **grado** de un polinomio reducido es el grado de su término de mayor grado.
> - Un polinomio es **completo** cuando tiene términos de todos los grados inferiores al grado del polinomio. En caso contrario, es **incompleto**.

#### Raíces de un polinomio

Si $P(a)=0$, entonces $a$ es **raíz** de $P(x)$, y si $a$ es raíz de $P(x)$, entonces $P(a)=0$. Es decir, todo valor de $x$ que anule al polinomio es raíz.

🔎 ***Ejemplo:*** las raíces de $P(x)=x^2+5x+6$ son $-3$ y $-2$.

$$P(-3)=(-3)^2+5\cdot(-3)+6=9-15+6=0$$

$$P(-2)=(-2)^2+5\cdot(-2)+6=4-10+6=0$$

> [!ATTENTION|label:Ejemplo resuelto]
> Dado $P(x)=5x^2-3x+2x+1-3$:
>
> **a) Obtené el polinomio reducido.** Se resuelven las operaciones entre términos semejantes:
>
> $$P(x)=5x^2\underbrace{-3x+2x}_{-x}+\underbrace{1-3}_{-2}=5x^2-x-2$$
>
> **b) Determiná el grado.** El grado es $2$.
>
> **c) ¿Cuántos términos tiene y cuál es el independiente?** Tiene tres términos y el término independiente es $-2$.
>
> **d) ¿Es completo?** Sí, porque tiene términos de grado $2$, $1$ y $0$.

#### Valor numérico

El **valor numérico** de $P(x)$ para $x=a$ se obtiene sustituyendo $x$ por $a$ y operando.

🔎 ***Ejemplo:*** si $P(x)=2x^2+1$:

$$P(2)=2\cdot 2^2+1=9$$

$$P(10)=2\cdot 10^2+1=201$$

### Sistematización de lo estudiado

#### Polinomios: nociones básicas

> [!WARNING|label:Pregunta]
> **¿Qué es un polinomio?**
> 
> Es una expresión algebraica de la forma
>
>$$P(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$$
>
>donde $a_n, \ldots, a_0$ son números reales, $a_n \neq 0$ y $n \in \mathbb{N}_0$.

**Elementos de un polinomio.** En $P(x)=-3x^4+2x^2-7x+5$:

| Elemento | Valor |
| --- | --- |
| Coeficiente principal | $a_n=-3$ |
| Grado | $n=4$ |
| Término independiente | $a_0=5$ |
| Cantidad de términos | $4$ |

**Grado.** Es el mayor exponente de la variable con coeficiente no nulo. Por ejemplo, $P(x)=5x^3-x+4$ tiene grado $3$.

**Clasificación según la cantidad de términos**

| Nombre | Cantidad de términos | Ejemplo |
| --- | --- | --- |
| Monomio | Uno | $2x^3$ |
| Binomio | Dos | $x^2-5$ |
| Trinomio | Tres | $x^2+3x-1$ |
| Polinomio | Más de tres | $-3x^4+2x^2-7x+5$ |

**Reducidos y completos**

- **Reducido:** no tiene términos semejantes. Ejemplo: $2x^3+4x-1$
- **Completo:** tiene términos de todos los grados, desde el mayor hasta el término independiente. Ejemplo: $x^3+2x^2+x+1$

**Valor numérico.** Es el número que se obtiene al reemplazar la variable por un valor. Si $P(x)=2x^2-3x+1$, entonces $P(2)=2\cdot 2^2-3\cdot 2+1=3$.

**Raíz.** $a$ es raíz de $P(x)$ si $P(a)=0$. Si $P(x)=x^2-x-6$, entonces $P(3)=3^2-3-6=0$, así que $3$ es raíz.

> [!TIP|label:En síntesis]
> - ✅ Identificamos si una expresión es un polinomio.
> - ✅ Reconocemos sus elementos (grado, coeficientes, términos).
> - ✅ Los clasificamos según la cantidad de términos.
> - ✅ Analizamos si está reducido y si es completo.
> - ✅ Calculamos valores numéricos y determinamos sus raíces.


### Ahora te toca a vos
**¿Cuál es el desarrollo de $(x+3)^2$?**

<details>
<summary>A) $x^2+9$</summary>
❌ No. Te falta el doble producto: $2 \cdot x \cdot 3$.
</details>

<details>
<summary>B) $x^2+6x+9$</summary>
✅ ¡Correcto! Es el cuadrado de un binomio.
</details>

<details>
<summary>C) $x^2+3x+9$</summary>
❌ Casi. El término del medio es el doble de $x \cdot 3$.
</details>

**Verdadero o falso**

$(a+b)^2 = a^2+b^2$

<details><summary>Verdadero</summary>❌ No. Falta el término $2ab$.</details>
<details><summary>Falso</summary>✅ ¡Correcto! $(a+b)^2 = a^2+2ab+b^2$.</details>

**Más de una correcta**

¿Cuáles son iguales a $x^2-9$? Probá todas.

<details><summary>A) $(x-3)(x+3)$</summary>✅ Sí, es una diferencia de cuadrados.</details>
<details><summary>B) $(x-3)^2$</summary>❌ No, da $x^2-6x+9$.</details>
<details><summary>C) $(x+3)(x-3)$</summary>✅ Sí, el orden de los factores no cambia el producto.</details>

**Pensá y compará**

Factorizá $x^2+5x+6$ en tu carpeta.

<details><summary>💡 Pista</summary>Buscá dos números que sumen $5$ y multiplicados den $6$.</details>
<details><summary>Ver la solución</summary>$(x+2)(x+3)$</details>

**Encontrá el error**

Paso 1: $2(x+3)=10$  
Paso 2: $2x+3=10$  
Paso 3: $x=\frac{7}{2}$

¿En qué paso está el primer error?

<details><summary>En el paso 2</summary>✅ Sí. El $2$ también multiplica al $3$: $2x+6=10$.</details>
<details><summary>En el paso 3</summary>❌ Ese paso sale bien del anterior. El error está antes.</details>

**Elegí todas las soluciones**

¿Qué valores verifican $x^2-4=0$?

<details><summary>$x=2$</summary>✅ Sí, $2^2-4=0$.</details>
<details><summary>$x=-2$</summary>✅ Sí, $(-2)^2-4=0$.</details>
<details><summary>$x=4$</summary>❌ No, $4^2-4=12$.</details>


**1. Explorá el gráfico**

Mové los deslizadores. ¿Qué pasa cuando $a$ es negativo? ¿Qué cambia al mover $c$?

<iframe src="parabola.html" width="100%" height="600" style="border:0"></iframe>

<details><summary>Ver qué deberías observar</summary>Si $a$ es negativo, la parábola abre hacia abajo. Al mover $c$, sube o baja, y cambia el punto donde corta al eje $y$.</details>

**2. Encontrá el error**

$5-(x-3) = 5-x-3 = 2-x$

<details><summary>Ver el error</summary>El signo menos afecta a los dos términos: $5-x+3 = 8-x$.</details>

**3. Desafío con pistas**

Factorizá $x^2-7x+12$

<details><summary>Pista 1</summary>Buscá dos números que multiplicados den $12$.</details>
<details><summary>Pista 2</summary>Además tienen que sumar $-7$.</details>
<details><summary>Solución</summary>$(x-3)(x-4)$</details>

**4. Juego: subí de nivel** (anotá 1 punto por cada acierto al primer intento)

Nivel 1: resolvé $2x+3=11$

<details><summary>x = 7</summary>❌ Restá 3 antes de dividir.</details>
<details><summary>x = 4</summary>✅ ¡Pasaste al nivel 2! Resolvé $x^2=25$
<details><summary>Solo x = 5</summary>❌ Falta una solución.</details>
<details><summary>x = 5 y x = -5</summary>🏆 ¡Ganaste!</details>
</details>

**5. ¿Cómo venís?**

<details><summary>🟢 Lo entendí</summary>Seguí con la próxima sección.</details>
<details><summary>🟡 Tengo dudas</summary>Rehacé el desafío sin mirar las pistas.</details>
<details><summary>🔴 Necesito repasar</summary>Volvé a la explicación y probá de nuevo.</details>


**1. Resolvé $2x = 8$**

- [ ] $x=2$
- [x] $x=4$
- [ ] $x=6$

**2. ¿Cuáles verifican $x^2-4=0$?**

- [x] $x=2$
- [x] $x=-2$
- [ ] $x=4$

## Operamos con polinomios

### Recordamos y aprendemos

Explicaciones teóricas breves, definiciones, propiedades, fórmulas.
Incorporación de los videos explicativos.

### Sistematización de lo estudiado

Esquemas o síntesis de lo teórico.
Ejemplos resueltos paso a paso, con explicaciones de los procedimientos.

### Ahora te toca a vos  
Ejercicios

## Factorizamos polinomios

### Recordamos y aprendemos

Explicaciones teóricas breves, definiciones, propiedades, fórmulas.
Incorporación de los videos explicativos.

### Sistematización de lo estudiado

Esquemas o síntesis de lo teórico.
Ejemplos resueltos paso a paso, con explicaciones de los procedimientos.

### Ahora te toca a vos  
Ejercicios

## Trabajamos con expresiones racionales

### Recordamos y aprendemos

Explicaciones teóricas breves, definiciones, propiedades, fórmulas.
Incorporación de los videos explicativos.

### Sistematización de lo estudiado

Esquemas o síntesis de lo teórico.
Ejemplos resueltos paso a paso, con explicaciones de los procedimientos.

### Ahora te toca a vos  
Ejercicios



