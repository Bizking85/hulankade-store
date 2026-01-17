# Website Design Plan: Hulankade Online Store

## 1. Sitemap

*   **Home (`/`)**
    *   Header: Logo, Search, Menu, Cart/WhatsApp Badge
    *   Hero Section: Highlight specific machines (e.g., ProCut), Call to Action (Shop Buttons)
    *   Popular Categories: Grid links (Stationery, File Items, etc.)
    *   Hot Goods: Carousel of top-selling items
    *   Business Services: Quick link to binding/laminating services
    *   Footer: Quick links, Contact Info, Socials
*   **Shop (`/shop`)**
    *   Sidebar: Category Filter, Price Range, Availability Toggle
    *   Main Grid: Product Cards (Image, Title, Price, "Add to Cart", "WhatsApp Order")
    *   Pagination/Load More
*   **Category Page (`/shop/[category]`)**
    *   Specific layout for "Files", "Papers", etc.
*   **Product Details (`/product/[id]`)**
    *   Gallery (Main image + thumbnails)
    *   Details: Title, Price, SKU, Availability Badge
    *   Actions: Quantity Selector, "Add to Cart", "Order via WhatsApp" (Direct)
    *   Description & Specs (Tabs or visible list)
*   **Cart (`/cart`)**
    *   List of items with customizable quantities/notes
    *   Summary: Subtotal, Total Items
    *   Primary Action: **"Send Order via WhatsApp"** (Constructs the message)
*   **Contact (`/contact`)**
    *   Map/Address
    *   Direct WhatsApp Link
    *   Phone/Email
*   **Login/Account** (Future/Simple)
    *   Order history (Local storage based initially)

## 2. WhatsApp Ordering Flow

This is the core differentiator.

1.  **Direct Order (Single Item)**:
    *   User clicks "Order via WhatsApp" on a Product Page.
    *   System generates link: `wa.me/PHONE?text=I want to order [Product] - Qty: [X]...`
    *   Opens WhatsApp immediately.

2.  **Cart Order (Multiple Items)**:
    *   User adds multiple items to Cart.
    *   Goes to Cart Page.
    *   Clicks "Send Order via WhatsApp".
    *   System constructs message:
        ```text
        New Order from Hulankade:
        - 1x ProCut 858 (Notes: Red) ... LKR 5000
        - 10x Binding Wire ... LKR 2000
        Total Est: LKR 7000
        Name: [User Input]
        Delivery: [User Input]
        Link: [CartURL]
        ```
    *   Opens WhatsApp with this pre-filled text.

## 3. Technology Stack

To achieve the "premium" feel with "easy navigation" and "persistent cart":

*   **Framework**: **React** (via **Vite**)
    *   *Why*: Fast components, easy state management for the Cart/Message generation, and smooth page transitions.
*   **Styling**: **Vanilla CSS** (Modular Approach)
    *   *Why*: Full control over the specific "glassmorphism" and "vibrant" design requirements without fighting framework defaults.
*   **State Management**: React Context API + LocalStorage (for persistent cart).
*   **Routing**: React Router DOM.
*   **Icons**: React Icons (e.g., Lucide or FontAwesome).

## 4. Visual Style & Wireframe Notes

*   **Color Palette**: Vibrant, modern. perhaps a primary "Electric Blue" or "Teal" mixed with soft gradients.
*   **Glassmorphism**: Translucent cards for products and categories over a subtle gradient background.
*   **Typography**: Clean sans-serif (e.g., 'Inter' or 'Poppins') for readability.
*   **Mobile First**: Permanent bottom bar or easily accessible hamburger menu since WhatsApp usage is mobile-heavy.
