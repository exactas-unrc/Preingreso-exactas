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

> [!WARNING|label:Actividad 1 - Reconocemos polinomios]
> Marcá todas las expresiones que son polinomios en $x$.

- [x] $3x^4-2x^2+5x-1$
- [ ] $\dfrac{2}{x}+3x-1$
- [x] $5x^3-2x+7$
- [ ] $\sqrt{x}+2$
- [x] $4x^2-3x+8$
- [x] $7$

> [!WARNING|label:Actividad 2 - Clasificamos]
> Completá los casilleros para $P(x)=-3x^4+2x^2-7x+5$.

- Grado: [[4]]
- Cantidad de términos: [[4]]
- Coeficiente principal: [[-3]]
- Término independiente: [[5]]

> [!WARNING|label:Actividad 3 - Reducidos y completos]
> Para cada polinomio, marcá si es reducido y si es completo. Si no está reducido, reducilo antes de decidir si es completo.

**$P(x)=3x^3-2x^2+x-5$** ¿Es reducido?

- [x] Sí
- [ ] No

¿Es completo?

- [x] Sí
- [ ] No

**$Q(x)=2x^3+4x^2-3x^3+1$** ¿Es reducido?

- [ ] Sí
- [x] No

¿Es completo?

- [ ] Sí
- [x] No

**$R(x)=5x^4-2x^2+7$** ¿Es reducido?

- [x] Sí
- [ ] No

¿Es completo?

- [ ] Sí
- [x] No

> [!WARNING|label:Actividad 4 - Calculamos valores]
> Sea $P(x)=2x^2-3x+1$. Calculá y escribí cada resultado.

- $P(-2)=$ [[15]]
- $P(0)=$ [[1]]
- $P(3)=$ [[10]]

> [!WARNING|label:Actividad 5 - Es raíz]
> Sea $P(x)=x^2-x-6$. Marcá los valores que son raíces.

- [ ] $x=0$
- [ ] $x=2$
- [x] $x=3$
- [x] $x=-2$

> [!WARNING|label:Actividad 6 - Exploramos un polinomio]
> Sea $P(x)=2x^3-3x^2-2x+3$.

**A.** Marcá todo lo que es verdadero.

- [x] Tiene grado $3$
- [x] Tiene cuatro términos
- [x] Su coeficiente principal es $2$
- [ ] Su término independiente es $-2$
- [x] Está reducido
- [x] Es completo

**B.** Calculá y escribí cada resultado.

- $P(1)=$ [[0]]
- $P(-1)=$ [[0]]
- $P(2)=$ [[3]]

**C.** Marcá cuáles son raíces.

- [x] $x=1$
- [x] $x=-1$
- [ ] $x=2$

**D.** ¿Puede tener más de una raíz? Elegí una respuesta.

<details><summary>Sí</summary>✅ Correcto. Ya encontraste dos: $P(1)=0$ y $P(-1)=0$. Un polinomio de grado $3$ puede tener hasta tres raíces reales; en este caso la tercera es $\frac{3}{2}$.</details>

<details><summary>No</summary>❌ Revisá los puntos B y C: tanto $1$ como $-1$ anulan el polinomio, así que tiene más de una raíz.</details>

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



