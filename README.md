<div align="center">

# Parul Exports

**Corporate website for Parul Exports, an Indian exporter of spices, food stuffs, and home and craft goods**

A four-page, mobile-first React site with an editorial design, scroll-driven animation and direct WhatsApp and email enquiries, built for a real business.

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?logo=reactrouter&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

**[Live site](https://parul-exports.vercel.app)**

<img src="docs/home.gif" alt="Scrolling through the Parul Exports home page" width="860">

</div>

---

## Contents

- [Brief](#brief)
- [Pages](#pages)
- [Design and engineering](#design-and-engineering)
- [Site architecture](#site-architecture)
- [Enquiry flow](#enquiry-flow)
- [Getting started](#getting-started)
- [Project structure](#project-structure)

## Brief

Export buyers judge a supplier by its website before they ever ask for a sample. The goal was a site that looks as considered as the product: clear categories, credible sourcing and packaging story, and the shortest possible path from interest to a conversation, especially on a phone.

## Pages

<table>
<tr>
<td width="50%"><img src="docs/home.jpg" alt="Home page"><br><sub><b>Home</b>: hero, product categories, export credentials</sub></td>
<td width="50%"><img src="docs/products.jpg" alt="Products page"><br><sub><b>Products</b>: filterable catalogue and auto-advancing carousel</sub></td>
</tr>
<tr>
<td><img src="docs/about.jpg" alt="About page"><br><sub><b>About</b>: sourcing, manufacturing and packaging story</sub></td>
<td><img src="docs/contact.jpg" alt="Contact page"><br><sub><b>Contact</b>: validated enquiry form</sub></td>
</tr>
</table>

<p align="center"><img src="docs/mobile.jpg" alt="Home page on a phone" width="260"><br><sub>Mobile layout</sub></p>

## Design and engineering

| Area | Approach |
|---|---|
| **Catalogue** | Products filtered by *Spices*, *Food Stuffs* and *Home and Crafts*. The carousel auto-advances and loops, and pauses on hover, on keyboard focus and when the tab is hidden. |
| **Motion** | GSAP and ScrollTrigger drive entrance and scroll animations. |
| **Navigation** | Pill navigation, and scroll position resets on every route change. |
| **Conversion** | A floating WhatsApp button on every page opens a pre-filled chat; the contact form validates inline and opens a pre-composed email. |
| **Mobile first** | Hand-tuned image crops and torn-paper section edges designed for small screens first. |

## Site architecture

```mermaid
flowchart TD
    APP["App.jsx<br/>BrowserRouter"] --> SHELL["Shared shell"]
    SHELL --> NAV["PillNav"]
    SHELL --> FOOT["Footer<br/>Instagram, Facebook"]
    SHELL --> WA["WhatsAppButton<br/>fixed on every page"]
    APP --> ROUTES{"Routes"}
    ROUTES -- "/" --> HOME["Home"]
    ROUTES -- "/products" --> PROD["Products<br/>category filter, carousel"]
    ROUTES -- "/about" --> ABOUT["About"]
    ROUTES -- "/contact" --> CONTACT["Contact<br/>validated form"]
```

## Enquiry flow

The site has no backend: every enquiry goes straight to the team through channels they already use.

```mermaid
flowchart LR
    V["Visitor"] --> W["WhatsApp button"] --> CHAT["wa.me chat<br/>with pre-filled message"]
    V --> F["Contact form"] --> VAL{"Inline validation<br/>name, email, message"}
    VAL -- valid --> MAIL["Pre-composed email<br/>to the company inbox"]
    VAL -- invalid --> F
```

## Getting started

```bash
git clone https://github.com/KaavyaGala546/Parul-Exports.git
cd Parul-Exports
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Project structure

```
src/
  App.jsx              router and shared shell
  PillNav.jsx          top navigation
  Footer.jsx           footer and social links
  WhatsAppButton.jsx   floating chat button
  pages/               Home, About, Products, Contact, each with its own stylesheet
public/images/         product and brand photography
```

---

<div align="center">
<sub>Designed and built by <a href="https://github.com/KaavyaGala546">Kaavya Gala</a></sub>
</div>
