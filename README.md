# Sameep — Online Shopping Website

Sameep is a front-end shopping website built as a college project using HTML, CSS, and vanilla JavaScript. It presents product collections, account pages, a cart, a simulated checkout and order flow, a browser-local wallet, and a category discovery page.

> **Project status:** This is a static, browser-based demonstration. Cart, wishlist, order, profile, address, payment-method, and wallet data are stored locally in the browser. There is no backend, database, real authentication, live inventory, or real payment processing.

## 1. Project Overview

### Purpose

Sameep demonstrates the main pages and interactions of a small online shopping experience. Users can browse category collections, add products to a local cart, save wishlist items, view account sections, and follow a simulated order flow.

### Main features

- Storefront with product cards, prices, quantities, wishlist controls, and add-to-cart actions.
- Product category and collection pages for groceries, cafe items, electronics, fashion, beauty, toys, and other collections.
- Category discovery page with image cards.
- Shared responsive sidebar and category navigation.
- Cart quantity editing, item removal, clear-cart action, and order summary.
- Checkout form with address selection, basic field validation, delivery fee calculation, and wallet or cash-on-delivery selection.
- Browser-local simulated orders and order-status progression.
- Profile, saved-address, settings, payment-method, order-history, support, and wishlist views.
- Wallet balance display and demo top-up controls.
- Local Lucide-compatible icon rendering and supplied SVG/raster assets.

## 2. Project Structure

The current project inventory contains 31 HTML pages, 4 shared CSS files, and 9 JavaScript files. It is a static site: HTML pages are at the root, shared styles and scripts are also at the root, and visual assets are stored in `image/` and `logo/`.

```text
College project/
├── Address.html
├── OTP.html
├── aboutus.html
├── README.md
├── allpage.html
├── baby-product.html
├── beauty.html
├── cafe.html
├── cart.html
├── categories.html
├── checkout.html
├── color.html
├── electronics.html
├── fashion.html
├── fresh.html
├── help&support.html
├── index.html
├── login.html
├── mens.html
├── mobiles.html
├── order-tracking.html
├── orderhistory.html
├── payment.html
├── profile.html
├── search.html
├── setting.html
├── skincare.html
├── special.html
├── toys.html
├── transactions.html
├── wallet.html
├── wishlist.html
├── account-pages.css
├── account-pages.js
├── additional-products.js
├── cart-storage.js
├── category-pages.css
├── category-products.js
├── home-products.js
├── lucide-offline.js
├── orders-storage.js
├── product-cards.css
├── site-sidebar.css
├── site-sidebar.js
├── wallet-transactions.js
├── .gitattributes
├── .hintrc
├── image/
│   ├── 2cea59a9-78f2-4223-8cfb-15cab1cbe6a8.jpg
│   ├── 2d268e0b-f941-44b8-b6bc-7e864009b83d.jpg
│   ├── 2d724573-d523-4979-96b2-8673a7288757.jpeg
│   ├── 2effd5ea-fe2b-49cb-abac-29b3b7df32bc.jpeg
│   ├── 3b0ce887-3b38-4450-b7da-9da0ad8b799d.png
│   ├── 3ee4afb8-0d98-469d-9972-6a3c27ea499f.jpeg
│   ├── 3M-Avagard-Chg-Handrub-Antiseptic-Solution-Pink.webp
│   ├── 4e5238de-adc2-4f0e-a1f7-0e9f6b9b29d4.jpeg
│   ├── 4f56106f-af2a-4233-94a8-53b52ffdded5.jpeg
│   ├── Aashirvaad-Turmeric-Powder-Haldi-Powder.webp
│   ├── BestValue-Sona-Masoori-Raw-Rice.webp
│   ├── Diet-Coke-Can-Cola-Sparkling-Soft-Drink-The-Coca-Cola-Company.webp
│   ├── Dove-Gentle-Nourishing-Body-Wash-24H-Moisture-Lock-For-Sensitive-Skin.webp
│   ├── e42efc1d-2df9-4183-aaf2-27a7fa807469.jpeg
│   ├── e907fc8c-92d6-415a-84aa-6f90b6e35e41.jpg
│   ├── f078a8dc-a9b6-41a6-9c6f-721d4892b8ee.png
│   ├── f43f529c-e2bd-416e-8cd7-93b34f7b055e.jpeg
│   ├── f79ba39f-79d6-4ef4-82d6-3122432951ed.jpeg
│   ├── GTS-Original-Kolam-Rice.webp
│   ├── Happi-Planet-Kitchen-Cleaner-Spray-Suitable-for-Stoves-Chimneys-Appliances-Cabinets.webp
│   ├── India-Gate-Dubar-Basmati-Rice-Long-Slender-Grains.webp
│   ├── Kurkure-Namkeen-Chilli-Chataka-Crunchy-Snacks.webp
│   ├── Kurkure-Namkeen-Green-Chutney-Style-Crunchy-Snacks.webp
│   ├── Medimix-Sandal-Handwash-Pump-Infused-with-Sandalwood-for-Germ-Protection-Moisturized-Hands.webp
│   ├── Onion.webp
│   ├── p1.jpeg
│   ├── Parachute-Coconut-Oil-Edible-.webp
│   ├── Parry-s-White-Label-Sugar.webp
│   ├── Red-Bull-Energy-Drink-Ready-To-Drink-Beverage.webp
│   ├── Surf-Excel-Matic-Liquid-Detergent-for-Front-Load-Removes-tough-Stains-in-1st-wash.webp
│   └── Tata-Sampann-High-in-Fibre-Poha.webp
└── logo/
    ├── sameep-animated.svg
    ├── sameep-en.svg
    └── sameep-hi.svg
```

### Important shared files

| File | Responsibility |
|---|---|
| `site-sidebar.js` / `site-sidebar.css` | Builds and styles the shared expandable sidebar, active-page links, support link, and profile link. Some pages have legacy sidebar markup which the shared stylesheet can hide. |
| `category-pages.css` | Shared category-page shell, headers, category tabs, content layout, and responsive rules. |
| `product-cards.css` | Product card rows, product images, prices, ratings, wishlist state, quantity controls, and add-to-cart buttons. |
| `account-pages.js` / `account-pages.css` | Renders and styles account sections such as addresses, orders, wishlist, settings, payment methods, support, rewards, and about. |
| `cart-storage.js` | Browser-local cart and wishlist data APIs and update events. |
| `orders-storage.js` | Browser-local order creation, retrieval, validation, history, and status progression. |
| `home-products.js`, `category-products.js`, `additional-products.js` | Build product sections/cards in the storefront, collection pages, and additional-products section. |
| `lucide-offline.js` | Local renderer that replaces `data-lucide` placeholders with inline SVG icons. |
| `wallet-transactions.js` | Present but empty; no wallet-transaction behavior is implemented in this file. |

### Assets and configuration

- `image/` contains 31 product/category raster images in JPEG, PNG, and WebP formats.
- `logo/` contains three local SVG logo variants: animated, English, and Hindi.
- Icons are rendered by the local `lucide-offline.js` script; there is no remote icon CDN.
- Pages primarily use the system font stack `"Segoe UI", Tahoma, Geneva, Verdana, sans-serif`; no custom font files are present.
- `.hintrc` extends the HTMLHint development rules and disables the `no-inline-styles` and `compat-api/css` hints.
- `.gitattributes` enables automatic text-file line-ending normalization.
- No package manifest or build configuration is present.

## 3. Page-by-Page Documentation

The following table covers every HTML file in the project. “Shared account renderer” means `account-pages.js` populates a mostly empty `<main data-account-page="...">` mount point at runtime.

| Page | Purpose, major components, navigation, and behavior |
|---|---|
| `Address.html` | Saved-address account page. The source contains an address-mode mount point; `account-pages.js` renders add/edit/remove/default-address controls and validates address fields. Uses the shared sidebar and account styles. |
| `OTP.html` | Four-digit OTP demonstration form with VERIFY, resend, and Back to Login links. The input has HTML constraints, but VERIFY navigates to `index.html` directly; no OTP verification or resend service is implemented. |
| `aboutus.html` | About/account information page rendered by the `about` mode of `account-pages.js`; the HTML itself is a dynamic mount point. Sidebar navigation is shared. |
| `allpage.html` | Sidebar and category-navigation prototype with a fixed header, logo/location placeholder, category tabs, and collapse control. Inline JavaScript toggles the sidebar and handles prototype navigation; some prototype destinations/controls are inconsistent or placeholders. |
| `baby-product.html` | Baby-products collection page with shared collection header, logo/location, and category tabs. Its product grid is populated by `category-products.js` with the baby collection. |
| `beauty.html` | Beauty collection page with shared category navigation and six static starter cards (lip tint, cream, highlighter, serum, cleanser, and nail-care set). `category-products.js` builds the richer interactive catalog at runtime. |
| `cafe.html` | Cafe collection page with shared category navigation and six static starter cards for cafe/drink items. Runtime collection rendering is provided by `category-products.js`. |
| `cart.html` | Cart page with page header, empty-cart state, cart item area, order summary, Continue shopping link, checkout link, and Clear cart button. Inline JavaScript renders items, updates quantities/subtotals/totals, removes items, handles empty state, and responds to cart/storage updates. |
| `categories.html` | Explore/category-discovery page with branded header, image-led rounded category cards, and sidebar navigation. Cards link to Fresh, Cafe, Electronics, Mobiles, Fashion, Men's, Beauty, Skincare, Toys, Baby Products, Special, Home, and All Products. Sidebar collapse uses inline JavaScript; search/filter UI is not present. |
| `checkout.html` | Demo checkout with empty-cart handling, delivery form, saved-address selection/change, payment-method selection (Cash on Delivery or Wallet), and order summary. Validates required details and phone/PIN formats; calculates delivery as free at ₹499+ or ₹40 otherwise. A successful demo creates a local order and sends the user to `order-tracking.html`. No real payment is made. |
| `color.html` | Single featured-product demonstration (Premium Cloth) with product image, price/discount, brand/rating/details, wishlist toggle, quantity controls, and Add to cart. Inline JavaScript connects cart/wishlist behavior. Its category-navigation container is empty. |
| `electronics.html` | Electronics collection page with category navigation and six static starter cards (computer/accessory products). `category-products.js` renders the interactive product catalog. |
| `fashion.html` | Fashion collection page with category navigation and six static starter cards (clothing, shoes, bag, and accessories). `category-products.js` renders the interactive product catalog. |
| `fresh.html` | Fresh grocery collection page with category navigation and six static starter cards (vegetables, fruit, and produce). `category-products.js` renders the interactive product catalog. |
| `help&support.html` | Help/support account page rendered by the `support` mode of `account-pages.js`. The HTML is a dynamic mount point; the account renderer supplies support content and links (including a mail handoff where provided). |
| `index.html` | Main storefront. Includes the site sidebar, logo/location/category navigation, product sections, product cards, cart/wishlist/quantity interactions, and generated collections. Loads product, cart, icon, and sidebar scripts. |
| `login.html` | Phone-login demonstration with country-code selector, phone field, remember-me checkbox, forgot-password link, and LOGIN button. Validates a 10-digit phone number, shows a brief loading state, and redirects to OTP after a simulated delay. It does not authenticate with a server; Forgot password is an inert `#` link. |
| `mens.html` | Men's collection shell with shared collection header and category tabs. The source grid is empty; `category-products.js` supplies its page-specific collection. |
| `mobiles.html` | Mobile-products collection page with category navigation and six static starter cards (phones and accessories). Runtime interactive cards are built by `category-products.js`. |
| `order-tracking.html` | Browser-local order status page. Reads the order ID from the query string, displays order details and a progress timeline, and lets the user advance the simulated status. Includes links back to order history. Statuses are not supplied by a shipping service. |
| `orderhistory.html` | Orders account page rendered by `account-pages.js` using `orders-storage.js`; displays locally saved orders and tracking links when available. |
| `payment.html` | Payment-method account page rendered dynamically by `account-pages.js`; supports local UPI/card summary data and validation. No real payment processing occurs. |
| `profile.html` | Account dashboard with identity/balance area, shortcuts, account menu, and logout action. Links to Orders, Help & Support, Wishlist, Wallet, Addresses, Settings, Payment, and Login. Account data is browser-local. |
| `search.html` | Search/results-style catalog with a search input, category navigation, product cards, wishlist controls, and cart quantity controls. The input is displayed but has no implemented filtering listener. |
| `setting.html` | Settings page rendered dynamically by the `settings` mode of `account-pages.js`; includes profile/notification preferences and validation backed by browser storage. |
| `skincare.html` | Skincare collection shell with category header/tabs and an initially empty product grid. `category-products.js` supplies the collection and product controls. |
| `special.html` | Special collection shell with category header/tabs and an initially empty product grid. `category-products.js` supplies the collection and product controls. |
| `toys.html` | Toys collection page with category navigation and six static starter cards. `category-products.js` generates the interactive catalog. |
| `transactions.html` | Empty placeholder file; it contains no page markup, styles, or script references. |
| `wallet.html` | Demo wallet page showing the browser-saved balance and preset/custom top-up amounts. Validates whole-number top-ups within ₹10–₹50,000 and updates local storage; no payment is made. |
| `wishlist.html` | Wishlist account page rendered by `account-pages.js`; displays saved products, supports removal and adding saved products to cart, and links back to shopping when empty. |

### Collection-page notes

- Collection pages share a category header and tab navigation, with a different title and active category.
- Some pages have starter cards in their HTML; several newer categories start with an empty product grid. `category-products.js` converts/populates those grids at runtime and adds cart, wishlist, and quantity controls.
- Product details are demonstration data rather than live inventory.

## 4. HTML Tags Used

Pages begin with the HTML5 `<!doctype html>` declaration; this is a document declaration, not an element tag. The table covers tags present in source HTML as well as tags created by the project's scripts, which are identified in the use column.

| Tag | Purpose and project use | Example |
|---|---|---|
| `<html>` | Root element; pages specify their language. | `<html lang="en">` |
| `<head>` | Holds metadata, title, stylesheets, and scripts. | Each page's document head. |
| `<meta>` | Provides character encoding and viewport settings. | `<meta name="viewport" content="width=device-width, initial-scale=1.0">` |
| `<title>` | Sets the browser-tab title. | `<title>Explore Categories</title>` |
| `<link>` | Loads local CSS stylesheets. | `<link rel="stylesheet" href="site-sidebar.css">` |
| `<style>` | Holds page-specific embedded CSS on several pages. | Inline styles in `categories.html`, `index.html`, and demonstration pages. |
| `<script>` | Loads local JavaScript or contains page-specific interaction code. | `<script src="cart-storage.js"></script>` |
| `<body>` | Contains visible page content. | Main page shell and navigation. |
| `<main>` | Marks primary page content or a dynamic account mount. | `<main data-account-page="addresses"></main>` |
| `<aside>` | Holds complementary navigation/sidebar content. | Sidebar `<aside aria-label="Main navigation">`. |
| `<header>` | Groups a page or section heading/brand area. | Storefront and Explore headers. |
| `<nav>` | Groups page, category, or account navigation links. | Category tabs and sidebar links. |
| `<section>` | Groups a major thematic area. | Explore category grid or a product section. |
| `<div>` | Generic layout and dynamic-content container. | Cart summary and product grid wrappers. |
| `<h1>` | Main page heading. | Explore page title. |
| `<h2>` | Major section or product-card heading. | “Browse categories” and product names. |
| `<h3>` | Nested section or item heading. | Used for secondary content headings. |
| `<h4>` | Smaller nested heading used in page content. | Used by some account/header content. |
| `<p>` | Descriptive and supporting text. | Product summaries and status messages. |
| `<span>` | Inline labels, prices, badges, and icons. | Product rating and price labels. |
| `<small>` | Secondary compact text. | Category descriptions and supporting account text. |
| `<strong>` | Emphasized labels or names. | Account/category labels. |
| `<a>` | Navigation, external, and mail links. | `<a href="cart.html">Cart</a>` |
| `<button>` | Actions such as quantity, cart, sidebar, and form actions. | `<button type="button">Add to cart</button>` |
| `<form>` | Groups login, checkout, OTP, or account fields. | Login and checkout form. |
| `<label>` | Gives a form control an accessible label. | Label associated with phone/address inputs. |
| `<input>` | Collects text, phone, checkbox, OTP, or custom-amount values. | Phone number and OTP input. |
| `<select>` | Presents a choice such as country code, address, or payment type. | Checkout payment method selector. |
| `<option>` | Supplies choices for a `<select>`. | Cash on Delivery and Wallet choices. |
| `<textarea>` | Collects multi-line address or support details in dynamic forms. | Address editor generated by account scripts. |
| `<img>` | Displays local product, category, and logo images. | `<img src="image/Onion.webp" alt="Fresh groceries">` |
| `<i>` | Lucide icon placeholder used with `data-lucide`. | `<i data-lucide="shopping-cart"></i>` |
| `<hr>` | Visual separator between header/navigation areas. | Divider below the logo. |
| `<br>` | Explicit line break in compact form/notice text. | Used in a few short page messages. |
| `<ul>` | Unordered navigation or list structure. | Sidebar menu list. |
| `<li>` | Individual entry in list-based navigation. | A navigation item inside `<ul>`. |
| `<article>` | Product/card content unit; used in product markup and generated cards. | A product card/article. |
| `<output>` | Displays a calculated quantity/value in dynamically rendered cart content. | Cart quantity or total output created by JavaScript. |
| `<details>` | Expandable disclosure component created by account-page rendering. | Dynamic account details section. |
| `<summary>` | Visible heading/control for a `<details>` disclosure. | Summary for a dynamic account section. |
| `<svg>` | Vector icon markup created by `lucide-offline.js` from icon placeholders. | Inline navigation or product icon. |

JavaScript also creates other DOM elements at runtime, including cart/product/account controls. Not every generated element appears in the original HTML source.

## 5. CSS Properties and Styling

Styles are split between shared stylesheets and page-level `<style>` blocks. The overall visual theme uses warm cream backgrounds, white panels, muted brown text, and rose accents.

### Selectors and pseudo-classes

- Element selectors such as `body`, `a`, `img`, and `button`; class selectors such as `.category-card` and `.site-sidebar`; IDs for page-specific controls; and attribute selectors such as `[data-account-page]` and `[hidden]`.
- State and structural selectors include `:hover`, `:focus-visible`, `:active`, `:disabled`, `:last-child`, and `:has(...)`.
- Pseudo-elements such as `::before` and `::after` provide overlays and decorative separators. Scrollbar selectors such as `::-webkit-scrollbar` are used to hide or style scrollbars.
- CSS custom properties (`--content-offset`, theme colors, and spacing values) and `var()`/`calc()` expressions are used for coordinated layout values.

### Layout, color, and sizing

- Flexbox and CSS Grid build sidebars, headers, forms, category grids, product rows, account layouts, and checkout/order-summary columns. Related properties include `flex-direction`, `flex-wrap`, `flex-grow`, `flex-shrink`, `flex-basis`, `grid-template-columns`, `grid-template-rows`, `grid-column`, `grid-row`, `place-items`, `align-content`, and `align-self`.
- `position: fixed`, `sticky`, `absolute`, and `relative` control floating sidebars, headers, card overlays, and in-page anchors. `z-index` manages stacking.
- `display`, `gap`, `align-items`, `align-content`, `align-self`, `justify-content`, and `justify-items` control layout.
- `width`, `height`, `min-width`, `min-height`, `max-width`, `max-height`, and `aspect-ratio`, along with `margin`, `padding`, `inset`, `top`, `right`, `bottom`, `left`, and `box-sizing`, establish dimensions and spacing. `var()`, `calc()`, `min()`, and `max()` are used in responsive sizing.
- Background colors, images, radial/linear gradients, opacity, and translucent overlays establish the warm palette and improve text contrast over images. `backdrop-filter` and `isolation` are used for selected panel/layer effects.
- `border` and its side-specific forms, `border-radius`, and `box-shadow` distinguish panels, forms, cards, and sidebar controls.
- Typography uses `font`, `font-family`, `font-size`, `font-weight`, `font-style`, `line-height`, `color`, `text-align`, `letter-spacing`, `text-transform`, and `text-decoration`. The site uses system fonts rather than a downloaded font family.
- `overflow`, `overflow-x`, `overflow-y`, `overflow-wrap`, `text-overflow`, `white-space`, `line-clamp`, `-webkit-line-clamp`, `-webkit-box-orient`, `object-fit`, and `object-position` manage scrolling, clipped labels, and image presentation.
- `cursor`, `appearance`, `resize`, `pointer-events`, and `visibility` customize form controls and interaction states. `fill`, `stroke`, and `stroke-width` style icon artwork.
- `scroll-behavior`, `scroll-snap-type`, `scroll-snap-align`, `scrollbar-width`, and WebKit scrollbar pseudo-elements style scrollable navigation and product rows.

### Interaction and responsive design

- `transition` and `transform` are used for selected hover/focus interactions; `@keyframes` animations provide loading indicators on login/OTP demonstrations.
- `outline` and `outline-offset` focus rings make keyboard-focused form controls and links visible. `:hover`, `:active`, `:focus`, `:focus-visible`, `:disabled`, `:last-child`, `:has(...)`, `[hidden]`, `::before`, and `::after` provide state styling and decorative layers.
- Fixed and sticky layouts are adjusted with media queries, commonly at 980px, 700px, 600px, and 380px. These rules narrow/hide sidebar labels, change grid columns, stack form layouts, and resize headers and controls. Reduced-motion styling is also used on account UI.
- The category cards use rounded corners, image backgrounds with `object-fit: cover`, and a gradient overlay for text contrast. Their hover lift/shadow effect has been removed.

### Shared stylesheet responsibilities

| Stylesheet | Main styles |
|---|---|
| `site-sidebar.css` | Fixed expandable sidebar, navigation links/icons, active and hover states, profile section, legacy-sidebar compatibility, and narrow-screen widths. |
| `category-pages.css` | Shared category-page shell, header/logo/location, horizontally scrollable category tabs, page panels, and collection grid layout. |
| `product-cards.css` | Horizontal product rows, card/image sizing, prices, discounts, ratings, wishlist hearts, quantity controls, and add-to-cart buttons. |
| `account-pages.css` | Account-page cards, headings, forms, lists, actions, empty states, feedback, switches, and responsive account layouts. |

## 6. JavaScript Functionality

The project uses plain JavaScript with DOM APIs and browser storage. There is no framework, build step, backend API, or database connection.

| File | Functionality |
|---|---|
| `site-sidebar.js` | Creates the shared sidebar, sets active links from the current URL, builds category navigation where needed, supports expand/collapse, and renders icons (or text fallbacks). |
| `lucide-offline.js` | Implements `lucide.createIcons()` locally by replacing `data-lucide` placeholders with inline SVG icons. |
| `cart-storage.js` | Exposes `window.ShopCart` and `window.ShopWishlist`; validates data, reads/writes local storage, and dispatches cart/wishlist events. |
| `orders-storage.js` | Exposes `window.ShopOrders`; validates, creates, saves, lists, retrieves, and advances browser-local orders through six demo statuses. |
| `account-pages.js` | Reads `data-account-page` and renders profile-related views, including addresses, orders, wishlist, settings, payment methods, support, rewards, and about content. It also updates account/profile balance information. |
| `home-products.js` | Generates home product collections, card markup, images, prices, sizes, quantity controls, and wishlist/cart buttons. |
| `category-products.js` | Builds product cards for collection pages, uses page-specific catalog data where defined, and wires cart/wishlist/quantity behavior. |
| `additional-products.js` | Appends additional static product collections/cards to the storefront content. |
| `wallet-transactions.js` | Empty file; no functions or runtime behavior. |

Several pages also contain inline JavaScript:

- `index.html`, `search.html`, `categories.html`, and `color.html` handle page-specific sidebar, cart, wishlist, or card actions.
- `cart.html` dynamically renders and updates cart contents and totals.
- `checkout.html` validates delivery details, applies delivery cost, reads/writes address/wallet data, and creates a simulated order.
- `order-tracking.html` reads an order ID from the URL and advances its local status timeline.
- `login.html` validates a phone number and simulates a delayed login-to-OTP transition.
- `wallet.html` validates top-up amounts and changes a local demo balance.

### Functions and event-driven behavior

- `ShopCart` provides `readItems`, `writeItems`, `getItems`, `add`, `setQuantity`, `remove`, and `clear`; `ShopWishlist` provides wishlist toggling and button-state synchronization.
- `ShopOrders` provides `validateOrder`, `getAll`, `save`, `create`, `getById`, and `advance`.
- Page scripts attach click, input, and form-submit handlers to quantity buttons, wishlist buttons, forms, sidebar controls, and order actions. Cart/order/account changes are communicated with custom events and, where used, the browser `storage` event.
- Checkout, login, wallet, and account forms perform client-side checks. This is demo validation only; it is not a substitute for server-side validation.
- Horizontal product rows and category tabs can scroll; CSS scroll snapping is used on product rows. The project does not implement a separate carousel/slider with timed slides.
- Search is an intentionally documented gap: `search.html` has a search field but no filtering event handler.

### Browser storage and events

| Storage key / event | Use |
|---|---|
| `shop-cart-items` | Cart item data and quantities. |
| `shop-wishlist-items` | Saved wishlist items. |
| `shop-orders` | Created demo orders and status history. |
| `shop-wallet-balance` | Demo wallet balance. |
| `quickcart-saved-addresses` | Saved delivery addresses. |
| `quickcart-profile-settings` | Profile and notification settings. |
| `quickcart-payment-methods` | Demo UPI/card summary data. |
| `shop-cart-updated` | Signals a cart change within the page. |
| `quickcart-wishlist-updated` | Signals a wishlist change. |
| `shop-orders-updated` | Signals an order update. |
| `shop-wallet-balance-updated` | Signals a same-page wallet balance update. |

The browser's `storage` event is used for cross-tab synchronization in relevant flows. Data remains local to the browser profile and is not sent to a server. Forms and transitions that imply authentication or payment are demonstrations only.

## 7. Technologies Used

| Technology | Use |
|---|---|
| HTML5 | Page structure, forms, links, and semantic regions. |
| CSS3 | Layout, theme, product/account components, responsive behavior, and interactions. |
| Vanilla JavaScript (ES6+) | DOM rendering, event handling, validation, navigation, and browser-local state. |
| Web Storage API (`localStorage`) | Cart, wishlist, profile, address, payment-method, wallet, and order demo data. |
| Local Lucide-compatible icon renderer | Icons generated from `data-lucide` attributes by `lucide-offline.js`. |
| SVG, JPEG, PNG, WebP | Local brand marks and product/category images. |
| HTMLHint configuration | `.hintrc` extends the tool's development rule set; no package installation manifest is included. |

No external JavaScript framework, CSS framework, remote font service, API, or database is used by the inspected application files. The GitHub link on the Explore page and the support `mailto:` handoff are outbound links, not application APIs.

## 8. Website Navigation Flow

The shared sidebar connects the main site areas:

```text
Home (index.html)
├── Search (search.html)
├── Explore / Categories (categories.html)
│   ├── Fresh, Cafe, Electronics, Mobiles
│   ├── Fashion, Men's, Beauty, Skincare
│   └── Toys, Baby Products, Special, Home, All Products
├── Cart (cart.html)
│   └── Checkout (checkout.html)
│       └── Order tracking (order-tracking.html?id=...)
│           └── Order history (orderhistory.html)
├── Wallet (wallet.html)
└── Profile (profile.html)
    ├── Addresses (Address.html)
    ├── Settings (setting.html)
    ├── Payment methods (payment.html)
    ├── Wishlist (wishlist.html)
    ├── Orders (orderhistory.html)
    └── Help & Support (help&support.html)
```

The login demonstration links to the OTP demonstration, which currently routes to the storefront without verifying a code. Product category tabs and category tiles provide the primary shopping navigation. Some pages contain older/prototype navigation alongside the shared sidebar; the old prototype should not be treated as a fully consistent production flow.

## 9. Installation and Usage

No dependency installation or build command is required. Serve the project root as a static directory so local scripts and images load consistently.

### Run with Python's local static server

1. Install Python if it is not already available.
2. Open PowerShell or a terminal in the project root.
3. Start the server:

   ```powershell
   py -m http.server 8000
   ```

4. Open [http://localhost:8000/index.html](http://localhost:8000/index.html) in a browser.
5. To open another page directly, visit for example `http://localhost:8000/categories.html`.
6. Stop the server with `Ctrl+C`.

Alternatively, open the folder in Visual Studio Code and use a static-server extension such as Live Server if already available.

### Data behavior

Cart, wishlist, wallet, account, address, and order demo data are kept in the current browser's `localStorage`. Clearing site data or using another browser/profile will result in different or empty demo data. No actual payment, account authentication, delivery, or server synchronization occurs.

## 10. Future Improvements

- Connect a backend and database for accounts, product inventory, addresses, carts, and orders.
- Implement secure authentication and real OTP delivery/verification.
- Integrate a payment provider and replace the simulated wallet/checkout behavior.
- Implement the search input's filtering behavior and add useful empty/error states.
- Reconcile older prototype navigation with the shared sidebar and correct invalid destinations.
- Add consistent product/category imagery and verify each category points to the intended catalog.
- Add automated accessibility checks, browser tests, and HTML/CSS/JavaScript lint/build scripts.
- Improve data migration, storage failure handling, and cross-tab synchronization for browser-local features.
- Add deployment instructions and a production-ready configuration if the project gains a backend.