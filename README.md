# Calculadora de Incorporación al Ascensor - Comunidad de Propietarios

Este proyecto es una herramienta interactiva diseñada para facilitar el cálculo justo y transparente de la cuota que debe abonar un nuevo vecino al incorporarse a una comunidad de ascensor ya existente.

## Acceso Directo a la Aplicación
Puedes usar la aplicación directamente aquí:
👉 **[https://fervilber.github.io/calculo_ascensor_comunidad/](https://fervilber.github.io/calculo_ascensor_comunidad/)**

---

## ¿De qué trata este proyecto?

Cuando una comunidad de vecinos instala un ascensor y solo una parte de los propietarios asume el coste inicial, la Ley de Propiedad Horizontal (Art. 17.2) permite que otros vecinos se unan posteriormente. El reto suele ser determinar qué importe es el más justo para compensar a quienes adelantaron el capital hace años.

Esta aplicación automatiza esos cálculos basándose en criterios técnicos y legales habituales en España.

## Funcionamiento de la Aplicación

La calculadora desglosa el coste en dos grandes bloques:

1.  **Cuota de Instalación Actualizada**: 
    *   Toma el coste inicial de la obra y lo divide entre el nuevo número total de usuarios.
    *   Aplica el **IPC acumulado** (inflación) para que el dinero de hace años se traduzca a valor actual, asegurando que los fundadores no pierdan poder adquisitivo.
2.  **Cuota de Mantenimiento Histórico**:
    *   Calcula la parte proporcional (1/N) de todos los gastos de mantenimiento, luz, inspecciones y reparaciones que los vecinos originales han estado pagando durante los años de uso.

## Base Legal y Metodología

### 1. El marco legal (Art. 17.2 de la LPH)
La ley establece que los propietarios que no participen inicialmente en la instalación de un ascensor pueden incorporarse posteriormente. Para ello, deben abonar la cuota que les hubiera correspondido, debidamente actualizada aplicando el interés legal del dinero.

No se suele aplicar una "amortización por uso" (depreciación) a favor del que entra tarde. ¿Por qué? Porque el nuevo vecino se beneficia de una infraestructura ya consolidada que ha revalorizado su vivienda desde el primer día, sin haber adelantado el capital hace años.

### 2. Metodología de cálculo propuesta
Para que el reparto sea equitativo, el nuevo vecino debe pagar una cantidad que permita que, al final del proceso, todos los vecinos hayan pagado exactamente lo mismo (su cuota parte del coste inicial actualizada + su cuota parte del mantenimiento histórico).

### Características Principales:
*   **Ajuste Dinámico**: Permite cambiar el coste inicial, años de uso, número de vecinos, mantenimiento anual e IPC.
*   **Informe Profesional**: Genera un documento PDF detallado y compacto (en una sola cara A4) listo para imprimir y presentar en una junta de propietarios.
*   **Transparencia Total**: Muestra cuánto debe recibir cada vecino fundador para que, al final del proceso, todos hayan aportado exactamente lo mismo por el servicio.

## Tecnologías Utilizadas
*   **React + Vite**: Para una interfaz rápida y reactiva.
*   **Tailwind CSS v4**: Diseño limpio, moderno y adaptable.
*   **Lucide React**: Iconografía profesional.
*   **html2pdf.js**: Generación de informes técnicos en PDF desde el navegador.

---
*Desarrollado con un enfoque en la equidad y la transparencia para comunidades de vecinos.*
