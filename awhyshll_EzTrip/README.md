# EzTrip 

**EzTrip** is a modern, comprehensive travel planning platform dedicated to discovering the breathtaking diversity of India. We aim to make travel planning effortless, personalized, and authentic, connecting travelers with hidden gems, cultural heritage, and sustainable experiences across the country.

> **Travel Made Simple, Memories Made Forever.**

---

## 🚀 Features

### for Travelers

- **✨ AI-Powered Trip Planner**: A smart recommendation engine that creates personalized travel plans based on your budget, duration, group size, and specific interests (Adventure, Culture, Nature, Food, etc.).
- **🗺️ Personalized Itineraries**: Curated itinerary paths such as "Cultural Heritage Trail", "Eco-Adventure Path", and "Community Impact Journey" with detailed highlights and difficulty ratings.
- **📍 Destination Discovery**: Explore over 500+ curated destinations across all 28 Indian states, complete with rich visuals and essential information.
- **❤️ Favorites System**: Save your dream destinations and itineraries to your personal wishlist for easy access.
- **🎨 Immersive UI/UX**: A smooth, responsive interface featuring dynamic animations (Framer Motion) and interactive elements for a premium user experience.

### for Tourism Officials

- **📊 Tourism Analytics Dashboard**: A comprehensive hub for tracking key metrics like visitor trends, economic impact, sustainability scores, and community benefits.
- **📈 Impact Visualizations**: Interactive charts and data representations to monitor revenue distribution and environmental footprint.

---

## 🛠️ Tech Stack

This project is built with a modern frontend stack ensuring performance and scalability.

- **Frontend Framework**: [React](https://react.dev/) (v19) with [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **3D Elements**: [@splinetool/react-spline](https://spline.design/)
- **UI Components**: Swiper (for carousels)

---

## 📂 Project Structure

```bash
awhyshll_EzTrip/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and fonts
│   ├── components/      # Reusable UI components
│   │   ├── TripPlanner.jsx          # Core trip planning logic
│   │   ├── PersonalizedItineraries.jsx # Itinerary generation
│   │   ├── TourismAnalytics.jsx     # Analytics dashboard
│   │   ├── FeaturedDestinations.jsx # Destination showcase
│   │   └── ...
│   ├── pages/           # Application pages
│   │   ├── Landing.jsx              # Homepage
│   │   ├── AboutPage.jsx            # About us and mission
│   │   ├── DestinationsPage.jsx     # All destinations grid
│   │   └── ...
│   ├── store/           # Global state (Zustand)
│   ├── utils/           # Helper functions (Recommendation engine)
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Entry point
├── index.html           # HTML template
├── tailwind.config.js   # Tailwind configuration
└── package.json         # Project dependencies
```

---

## ⚡ Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/your-username/EzTrip.git
    cd EzTrip/awhyshll_EzTrip
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Run the development server**

    ```bash
    npm run dev
    ```

4.  **Open your browser**
    Navigate to `http://localhost:5173` to view the app.

---

##  Future Scope

We are constantly working to improve EzTrip. Here are some features we plan to introduce in the future:

1.  **🔐 Full Backend Integration**:
    - User authentication with social login (Google/Facebook).
    - Cloud database (Supabase/Firebase) to persist user itineraries, favorites, and profile data.

2.  **💳 Booking & Payments**:
    - Direct booking integration for hotels, flights, and local experiences.
    - Secure payment gateway integration.

3.  **🗣️ Social Features**:
    - User reviews and ratings for destinations.
    - Community forums for travelers to share tips and stories.
    - Itinerary sharing capabilities.

4.  **🗺️ Interactive Map Integration**:
    - Map-based trip planning with route visualization.
    - Distance calculators and nearby attraction finder.

5.  **🤖 Enhanced AI Travel Assistant**:
    - A conversational AI chatbot (powered by LLMs like Gemini/GPT) for real-time travel advice and query resolution.

6.  **📱 Mobile Application**:
    - Native mobile app development (React Native) for on-the-go planning.

7.  **🌐 Multi-Language Support**:
    - Localization for regional Indian languages to make the platform accessible to a wider audience.

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements or want to add new features, please feel free to fork the repository and submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

Built with ❤️ in India by the EzTrip Team.
