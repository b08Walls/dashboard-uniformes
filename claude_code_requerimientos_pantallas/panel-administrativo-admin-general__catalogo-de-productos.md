
# Catálogo de Productos

## 🧭 Módulo
Panel Administrativo (Admin General)

## 🎯 Propósito de la pantalla
Descripción breve:
- Esta pantalla pertenece al módulo **Panel Administrativo (Admin General)**.
- Su función principal es permitir al usuario realizar las acciones listadas en este documento.
- Es utilizada por: (definir roles)

---

## 🧩 Features de la pantalla
- Ver catálogo de productos

---

## 📌 Requerimientos funcionales (Claude Code Optimized)
```yaml
screen: "Catálogo de Productos"
module: "Panel Administrativo (Admin General)"
requirements:
  - id: FR-01
    text: "Ver catálogo de productos"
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
