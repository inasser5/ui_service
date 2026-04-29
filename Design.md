# Design.md — Unified Medicine Platform

## 1. Visual Identity & Philosophy
- **Concept:** "Precision, Professionalism, and Innovation."
- **Layout Style:** Clean, minimalist, and symmetrical. Use a Schematic UI approach (thin lines, high contrast, technical feel).
- **Language & Direction:** Primary language is Arabic. Direction is RTL.

---

## 2. Color Palette (Strict Compliance)

Apply the following distribution **(60/25/15)**:

### Primary Palette

| Color Name      | Hex Code  | Usage (Distribution) | Functional Role                                      |
|-----------------|-----------|----------------------|------------------------------------------------------|
| Deep Tech Blue  | `#007CB1` | 60%                  | Backgrounds, Primary Buttons, Branding               |
| Vibrant Green   | `#00B259` | 25%                  | Success States, Stock Indicators, "Available" labels |
| Action Orange   | `#F15A31` | 15%                  | Scanner Viewfinders, Critical Alerts, Urgent CTAs    |

### Secondary Palette

| Color Name    | Hex Code  | Usage                                                       |
|---------------|-----------|-------------------------------------------------------------|
| Midnight Navy | `#24338A` | Typography (Headings) and deep contrast elements            |
| Sand Gold     | `#C3A067` | Accent for Herbal Medicine branding                         |
| Muted Slate   | `#AFB5BF` | Borders, disabled states, and secondary text                |

---

## 3. Typography

- **Font Family:** `IBM Plex Sans Arabic`, sans-serif.

### Scale

| Weight  | Usage                                          | Desktop Size | Mobile Size |
|---------|------------------------------------------------|--------------|-------------|
| Bold    | Page Headers                                   | 32px         | 24px        |
| Medium  | Sub-headers and Button labels                  | —            | —           |
| Regular | Data tables, descriptions, and body text       | —            | —           |

- **Metrics:** Line-height must be strictly `1.5` for readability.

---

## 4. Iconography & Graphical Assets

- **Icon Style:** Minimalist Line Art with rounded terminals.
- **Duo-tone Logic:** Base icons are `#AFB5BF` (Gray) with secondary strokes in Primary Colors (Blue / Green / Orange).

### Asset Categories

| Service      | Icon Theme                       |
|--------------|----------------------------------|
| Human Med    | Capsule / Tablet icons           |
| Herbal Med   | Leaf / Natural icons             |
| Vet Med      | Medical Dropper / Animal icons   |

- **Watermark:** The "Curved Logo Pattern" must be applied at **3–5% opacity** on main backgrounds or card surfaces.

---

## 5. UI Components & Motion

### Cards
- **Border-radius:** `16px`
- **Shadow:** `0 4px 20px rgba(0, 0, 0, 0.05)`

### Interactions
- **Hover state:** Subtle scale-up (`scale-102`) with a transition duration of `300ms`.

### Animations (Framer Motion)
- **Enter Animation:** Fade-in with a `20px` slide-up from the Y-axis.
- **Transitions:** Smooth `ease-in-out`.

---

## 6. Development Integration

- **API Base URL:** `http://localhost:8000`

### Routes

| Service       | Route                    | Input Method   |
|---------------|--------------------------|----------------|
| Human Med     | `/medicine/human`        | Barcode input  |
| Vet Med       | `/medicine/vet/ocr`      | Image upload   |
| Herbal Med    | `/medicine/herbal/ocr`   | Image upload   |

### Search Strategy
Implement sequential fallback search in the following order:
1. `TradeName`
2. `AgentName`
3. `ManufactureName`
