<div align="center">

# Parul Exports

**Website for Parul Exports, an Indian exporter of spices, food stuffs and home & craft goods.**
A four-page, mobile-first React site with a premium editorial look, scroll animation and direct WhatsApp enquiries.

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?logo=reactrouter&logoColor=white)

<img src="docs/home.gif" alt="Scrolling through the Parul Exports home page" width="860">

</div>

---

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

## Highlights

- **Product catalogue** filtered by *Spices, Food Stuffs, Home & Crafts*, with an accessible carousel that auto-advances, loops, and pauses on hover, focus or when the tab is hidden.
- **GSAP + ScrollTrigger** entrance and scroll animations.
- **Pill navigation** and a **floating WhatsApp button** on every page that opens a pre-filled chat.
- **Contact form** with inline validation (name, email format, message).
- **Phone-first layout**, with hand-tuned crops and torn-paper section edges for small screens.
- Footer links to the business's Instagram and Facebook pages.

## Run it locally

```bash
git clone https://github.com/KaavyaGala546/Parul-Exports.git
cd Parul-Exports
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Structure

```
src/
  App.jsx              routes: /, /about, /products, /contact
  PillNav.jsx          top navigation
  Footer.jsx           footer and social links
  WhatsAppButton.jsx   floating chat button
  pages/               Home, About, Products, Contact (each with its own CSS)
public/images/         product and brand photography
```

---

<div align="center">
Designed and built by <a href="https://github.com/KaavyaGala546">Kaavya Gala</a>
</div>
