A modern, responsive Netflix-style streaming platform UI built using React (Vite) and CSS.  
This project focuses purely on frontend development, showcasing routing, state management, and interactive UI components.

<img width="1909" height="1007" alt="Screenshot 2026-01-23 000026" src="https://github.com/user-attachments/assets/62d1951f-eaf7-42a2-bdc4-8079103dd7b9" />
<img width="1897" height="760" alt="Screenshot 2026-01-23 000035" src="https://github.com/user-attachments/assets/c51046a3-6662-43b5-8bc0-cc8c45650f35" />
<img width="1278" height="997" alt="Screenshot 2026-01-23 000047" src="https://github.com/user-attachments/assets/a842a2be-aa29-476b-abee-f06b404b1b9b" />
<img width="1184" height="783" alt="Screenshot 2026-01-23 000054" src="https://github.com/user-attachments/assets/0521e879-cde8-4b3e-a154-5b0003a99efc" />
<img width="1435" height="634" alt="Screenshot 2026-01-23 000108" src="https://github.com/user-attachments/assets/a4461769-d207-4974-aed5-d8ddd97b184e" />
<img width="1071" height="701" alt="Screenshot 2026-01-23 000117" src="https://github.com/user-attachments/assets/4119e9ca-6ccb-4eb0-82c3-c618e286b5c3" />

Overview:
Stream App UI simulates the user experience of a real-world OTT platform.  
Users can browse movies, search content, manage a personal watchlist, and navigate between multiple sections using a clean dashboard layout.

The goal of this project is to demonstrate:
- Component-based architecture
- Client-side routing
- State management
- Interactive UI/UX design
- Local storage persistence

Features:
Core Functionality:
- Sidebar navigation with active page highlighting
- Multi-page routing using React Router
- Browse movies with posters
- Real-time search filtering
- Add movies to Watchlist
- Remove movies from Watchlist
- LocalStorage data persistence

Additional Pages:
- Coming Soon (upcoming releases)
- Friends (user cards layout)
- Settings (theme toggle)

UI/UX:
- Hero banner with Play button
- Responsive dashboard layout
- Hover animations and transitions
- Dark theme interface
- Clean and modern design

Tech Stack:
| Technology | Purpose |
|-----------|---------|
| React (Vite) | Frontend framework |
| React Router DOM | Client-side routing |
| CSS3 | Styling and layout |
| JavaScript (ES6) | Logic and interactivity |
| LocalStorage | Persistent watchlist storage |

Project Structure:
## Project Structure

```text
src/
├── components/
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   ├── Hero.jsx
│   ├── MovieRow.jsx
│   └── CardRow.jsx
├── pages/
│   ├── Browse.jsx
│   ├── Watchlist.jsx
│   ├── ComingSoon.jsx
│   ├── Friends.jsx
│   └── Settings.jsx
├── data/
│   └── movies.js
├── App.jsx
├── main.jsx
└── App.css
```



Installation & Setup:
Clone the repository:

```bash
git clone https://github.com/Asmita0924/stream-app-ui.git
Navigate into the project directory:

bash
Copy code
cd stream-app-ui
Install dependencies:

bash
Copy code
npm install
Run the development server:

bash
Copy code
npm run dev
Open in browser:

arduino
Copy code
http://localhost:5173
```
Author:
Asmita Singh
GitHub: https://github.com/Asmita0924

License:
This project is for educational and learning purposes.
