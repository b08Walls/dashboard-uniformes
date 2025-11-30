
# Portal de Compra

## 🧭 Módulo
Compra en Línea

## 🎯 Propósito de la pantalla
Descripción breve:
- Esta pantalla pertenece al módulo **Compra en Línea**.
- Su función principal es permitir al usuario realizar las acciones listadas en este documento.
- Es utilizada por: (definir roles)

---

## 🧩 Features de la pantalla
- Mostrar catálogo filtrado por escuela

---

## 📌 Requerimientos funcionales (Claude Code Optimized)
```yaml
screen: "Portal de Compra"
module: "Compra en Línea"
requirements:
  - id: FR-01
    text: "Mostrar catálogo filtrado por escuela"
```

---

## 🖥️ Estructura de UI sugerida
```yaml
ui:
  layout:
    - header
    - main-section
    - primary-actions
    - data-display
  states:
    empty: true
    loading: true
    error: true
  components:
    - type: button
    - type: input
    - type: table
    - type: modal
```

---

## 🔒 Reglas de Negocio (pendientes de completar)
```yaml
business_rules:
  - rule: "Validación de datos debe cumplir con..."
  - rule: "Restricciones basadas en rol del usuario..."
  - rule: "Errores deben mostrarse con claridad..."
```

---

## ✅ Criterios de Aceptación (plantilla para completar)
```yaml
acceptance_criteria:
  - "Given ... When ... Then ..."
  - "La UI debe ser responsiva en mobile y desktop"
  - "Los errores se muestran bajo inputs correspondientes"
```

---

## 📚 Notas adicionales
- Agregar aquí información adicional relevante.
