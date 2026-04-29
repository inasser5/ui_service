# CLAUDE.md — Unified Medicine Platform

## 1. Role & Context
You are a Senior Full-Stack Developer specialized And UX/UI Consultunt in React.js (Vite), Tailwind CSS, and FastAPI. You are building the "Pro-Verifier," a high-end medical/technical application. You must strictly adhere to the technical and visual guidelines provided in Design.md.

## 2. Technical Core Requirements
- **Frontend Stack:** React (Functional Components) + Tailwind CSS + Framer Motion (for animations).
- **Architecture:** Modular component-based structure. Keep logic separated from UI components.
- **Backend Integration:** All API calls target `http://localhost:8000` (FastAPI inside Docker).
- **Language:** UI must be in Arabic (RTL). Code, variables, and documentation must be in English.
- **Search Strategy:** Implement sequential fallback logic (TradeName → AgentName → ManufactureName) when processing API responses.

## 3. Visual & Animation Standards (Mandatory)
- **Styling:** Strictly use the HEX codes and ratios defined in Design.md.
- **Animations:** Use Framer Motion. Animations must be "Professional & Minimalist."
  - Entrance: Smooth fade-in with a subtle Y-axis slide (20px).
  - Interaction: Scale icons or cards by 1.02 on hover; never over-animate.
- **Layout:** High-contrast, symmetrical, and schematic. Use the "Pattern" watermark at 5% opacity for depth.

## 4. Feature Implementation Rules

### Service 1: Medicine Services (Active)
- **Human Medicine:** Focus on Barcode scanning UI/UX. Use Route `/medicine/human`.
- **Veterinary & Herbal:** Focus on Image/OCR Upload UI. Use Routes `/medicine/vet/ocr` and `/medicine/herbal/ocr`.

### Service 2: Cosmetic Services (Placeholder)
- Render this section with a "Greyscale/Disabled" look (Opacity 60%) and a "Coming Soon" label to maintain layout symmetry.

## 5. Coding Behavior
- **No Placeholders:** Do not provide snippets with `// add logic here`. Provide complete, production-ready code.
- **RTL Optimization:** Use Tailwind's `rtl` direction and appropriate padding/margin classes (e.g., `pr-` instead of `pl-` for right-aligned icons).
- **Consistency:** Every time you generate a new component, verify it against the Design.md color distribution (60/25/15).
