Explicación de las características de la Programación Orientada a Objetos utilizadas

En los ejercicios 2 y 3 utilicé varias características fundamentales de la Programación Orientada a Objetos (OOP) para estructurar el programa de una manera más organizada, reutilizable y fácil de mantener.

Una de las principales características que apliqué fue la encapsulación, que consiste en agrupar los datos (atributos) y las operaciones (métodos) dentro de una misma clase. En mi caso, creé una clase Calculadora que contiene tanto las propiedades como los métodos que permiten realizar las operaciones básicas (suma, resta, multiplicación y división). Gracias a la encapsulación, el código queda más ordenado y se evita el acceso directo a los datos desde fuera de la clase, lo que ayuda a mantener la integridad de la información.

Por ejemplo, dentro de la clase definí métodos como sumar(), restar(), multiplicar() y dividir(), que permiten realizar los cálculos sin que el usuario o el resto del programa modifiquen directamente los valores internos. Esto representa claramente el principio de encapsulación.

También utilicé la abstracción, ya que la clase oculta los detalles del funcionamiento interno y solo muestra lo necesario para que el usuario pueda interactuar con ella. Es decir, el usuario puede usar los métodos de la clase sin saber exactamente cómo están implementados los cálculos. Por ejemplo, al llamar a calculadora.sumar(5, 3), el usuario obtiene el resultado sin preocuparse por la lógica interna del método.

Otra característica que tuve en cuenta fue la reutilización del código a través de la creación de métodos bien definidos. Aunque en este caso no utilicé herencia, la estructura del programa permitiría hacerlo fácilmente si más adelante quisiera crear una clase que extienda a Calculadora, por ejemplo una CalculadoraCientifica con operaciones adicionales. No lo consideré necesario para este trabajo porque el objetivo era implementar operaciones básicas y no había jerarquías de clases que lo justificaran.

Tampoco utilicé polimorfismo, ya que todas las operaciones son directas y no hay necesidad de redefinir métodos o comportamientos distintos según el tipo de objeto. Si el programa se expandiera en el futuro con clases derivadas, ahí sí podría aplicarse para modificar el comportamiento de ciertos métodos.

Los principios de encapsulación y abstracción fueron los más importantes para desarrollar los ejercicios, ya que permiten mantener el código claro, modular y fácil de modificar. La herencia y el polimorfismo no fueron necesarios en esta etapa, pero podrían implementarse en versiones más complejas de la calculadora.