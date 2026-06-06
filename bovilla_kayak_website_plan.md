# Bovilla Kayak -- Website Project Plan

## 1. Project Overview

**Project Name:** Bovilla Kayak\
**Location:** Bovilla Reservoir, Albania\
**Goal:** Create a modern website that promotes and sells kayaking
experiences at Bovilla Reservoir.\
**Primary Objective:** Convert visitors into bookings while showcasing
the natural beauty of the reservoir.

The website should focus heavily on **visual storytelling, smooth UX,
and fast mobile performance** since most visitors will come from mobile
devices and social media.

Tech Stack: - React.js - Vite - TailwindCSS - Deployed on Vercel or
Netlify

Reference Tailwind setup:
https://tailwindcss.com/docs/installation/using-vite

------------------------------------------------------------------------

# 2. Design Philosophy

## Mood & Vibe

The brand should feel:

-   Natural
-   Adventurous
-   Calm
-   Premium but accessible
-   Clean and modern

Think: - Nature tourism - Outdoor adventure - Fresh air - Mountains +
water - Freedom and exploration

Visual inspiration: - Minimal travel websites - Airbnb Experiences -
Patagonia-style outdoor branding

------------------------------------------------------------------------

# 3. Color Palette

Primary Colors

Deep Lake Blue\
`#0f3d5e`

Nature Green\
`#2f855a`

Sky Blue\
`#38bdf8`

Accent

Sunset Orange\
`#f97316`

Neutral

Soft Sand\
`#f5f5f4`

Dark Slate\
`#1f2937`

------------------------------------------------------------------------

# 4. Typography

Primary Font Inter

Headings Bold, large, modern

Body Clean, readable, light spacing

------------------------------------------------------------------------

# 5. Website Structure

Pages:

1.  Home
2.  Experiences / Tours
3.  Gallery
4.  About Bovilla
5.  Booking
6.  Contact

------------------------------------------------------------------------

# 6. Home Page Layout

## Hero Section

Full-screen image/video of kayaking on Bovilla Lake.

Overlay text:

Explore Bovilla by Kayak

Subtext:

Experience Albania's hidden reservoir surrounded by mountains and
crystal water.

CTA Buttons:

Book Your Adventure\
View Tours

------------------------------------------------------------------------

## Quick Highlights

3 Feature Cards

Stunning Nature\
Safe Guided Tours\
Easy Access from Tirana

------------------------------------------------------------------------

## Experiences Preview

Cards for:

Sunrise Kayak Tour\
Day Adventure Tour\
Private Kayak Rental

Each card includes:

Image\
Short description\
Duration\
Price\
Book button

------------------------------------------------------------------------

## Gallery Preview

Grid of beautiful kayaking images.

CTA:

View Full Gallery

------------------------------------------------------------------------

## About Bovilla

Short section explaining:

-   Location
-   Nature
-   Why it's unique
-   Only 30 minutes from Tirana

------------------------------------------------------------------------

## Booking CTA

Large centered call-to-action:

Ready for your next adventure?

Button: Book Your Kayak

------------------------------------------------------------------------

# 7. Experiences Page

Grid layout with tour cards.

Each tour includes:

Image\
Title\
Duration\
Difficulty level\
Price\
Description\
Book Now button

Example:

### Sunrise Kayak Tour

-   Duration: 2 hours
-   Difficulty: Easy
-   Best for photos and calm water.

### Adventure Kayak Tour

-   Duration: 3--4 hours
-   Explore hidden corners of Bovilla.

### Private Rental

-   Kayak + equipment rental.

------------------------------------------------------------------------

# 8. Gallery Page

Masonry grid layout.

Categories:

Kayaking\
Nature\
Drone Shots\
Visitors

Images should be large and immersive.

------------------------------------------------------------------------

# 9. About Page

Explain:

What Bovilla Reservoir is\
Why kayaking here is special\
Who runs the tours

Include:

Map\
Photos\
Short story about the business.

------------------------------------------------------------------------

# 10. Booking Page

Simple booking form.

Fields:

Name\
Email\
Phone\
Date\
Number of People\
Tour Type

Optional integration later:

Stripe / PayPal deposit.

------------------------------------------------------------------------

# 11. Contact Page

Information:

Phone\
WhatsApp\
Email\
Location Map

Quick contact form.

------------------------------------------------------------------------

# 12. React Project Structure

    src/
      components/
        Navbar.jsx
        Footer.jsx
        Hero.jsx
        TourCard.jsx
        GalleryGrid.jsx
        CTASection.jsx

      pages/
        Home.jsx
        Experiences.jsx
        Gallery.jsx
        About.jsx
        Booking.jsx
        Contact.jsx

      assets/
        images/
        icons/

      data/
        tours.js

      App.jsx
      main.jsx

------------------------------------------------------------------------

# 13. Key UI/UX Principles

Mobile-first design.

Large images.

Clear call-to-actions.

Fast loading.

Minimal text.

Smooth animations.

Use:

-   hover effects
-   subtle transitions
-   large clickable buttons

------------------------------------------------------------------------

# 14. Tailwind UI Components

Important components to design:

Navbar\
Hero Section\
Tour Cards\
Image Grid\
Booking Form\
CTA Sections\
Footer

Use consistent spacing:

`px-6 md:px-12 lg:px-24`

------------------------------------------------------------------------

# 15. Future Features

Possible future upgrades:

Online booking system\
Calendar availability\
Customer reviews\
Multi-language (English / Albanian)\
Weather widget\
Google Maps integration

------------------------------------------------------------------------

# 16. Deployment

Deploy using:

Vercel

or

Netlify

Steps:

1.  Build with Vite
2.  Push to GitHub
3.  Connect repository to hosting platform
4.  Auto deploy

------------------------------------------------------------------------

# End of Document
