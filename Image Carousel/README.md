# React Auto-Sliding Image Slider

This project demonstrates a clean and responsive **React Image Slider**
built using\
**State, useEffect, and basic CSS transitions**.

## 🚀 Features

-   Auto-slide every 3 seconds\
-   Manual next/previous controls\
-   Clickable indicators\
-   Smooth sliding animation\
-   Fully responsive\
-   Clean & reusable component

------------------------------------------------------------------------

## 📸 Slider Preview

### Slide 1

![Slide 1](7ca640c4-61c3-472b-8af0-e6b185bcc5cc.png)

### Slide 2

![Slide 2](4777345c-6d07-43bd-a90e-4ce87938a7e8.png)

### Slide 3

![Slide 3](8c31c0df-8d32-49e2-9475-83d9b90ec43e.png)

------------------------------------------------------------------------

## 📁 File Structure

    /src
     └── components
          └── Slider.jsx

------------------------------------------------------------------------

## 📦 Installation

``` bash
npm install
```

------------------------------------------------------------------------

## ▶ Usage

Import the component into your React project:

``` jsx
import Slider from "./components/Slider";

function App() {
  return (
    <div>
      <Slider />
    </div>
  );
}

export default App;
```

------------------------------------------------------------------------

## 🧠 How It Works

### 1️⃣ **Auto Slide**

`useEffect` + `setInterval` automatically updates the `current` slide
index.

### 2️⃣ **Manual Controls**

User clicks next/prev buttons → updates state → updates transform
animation.

### 3️⃣ **Clickable Indicators**

Dots represent each slide. Clicking a dot jumps to that slide.

### 4️⃣ **Sliding Animation**

CSS transform moves the slide container:

``` jsx
transform: translateX(-${current * 100}%)
```

------------------------------------------------------------------------

## 📚 Description

This slider component is perfect for **banners, hero sections, product
showcases**,\
and can be reused anywhere. It's lightweight, dependency‑free, and
beginner friendly.

You can easily customize: - Slide images - Speed of animation -
Height/width - Arrow + dot styles - Auto-play interval timing