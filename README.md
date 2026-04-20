# Student Notes Hub

A complete multi-page frontend website for sharing and downloading student study notes.

## Features

- **Modern UI/UX**: Clean, responsive design with blue and white color scheme
- **Dark Mode**: Toggle between light and dark themes
- **Mobile Friendly**: Fully responsive design for all devices
- **Search Functionality**: Live search for notes by title or subject
- **Subject Filtering**: Filter notes by subject category
- **Download Tracking**: Track download counts per note
- **Form Validation**: Client-side validation for upload and contact forms
- **Smooth Animations**: Card entrance animations and hover effects

## Pages

### 1. Home (index.html)
- Hero section with search bar
- Featured notes display
- Navigation to all pages

### 2. Subjects (subjects.html)
- Grid of subject cards
- Click to filter notes by subject
- Note count badges

### 3. Notes (notes.html)
- All notes display with filtering
- Download functionality with counter
- Subject-based filtering

### 4. Upload (upload.html)
- Form for uploading new notes
- Client-side validation
- Success modal

### 5. Contact (contact.html)
- Contact information display
- Contact form with validation

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables
- **JavaScript (ES6+)**: Vanilla JavaScript for interactivity
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family

## Project Structure

```
Project/
  index.html          # Home page
  subjects.html       # Subjects listing
  notes.html          # Notes with filtering
  upload.html         # Upload form
  contact.html        # Contact page
  style.css           # Global styles
  script.js           # JavaScript functionality
  notes/              # PDF files
  images/             # Image assets
```

## Getting Started

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Or run a local server:
   ```bash
   python -m http.server 8000
   ```
4. Navigate to `http://localhost:8000`

## Features Implementation

### Dark Mode
- Toggle button in navbar
- Saves preference in localStorage
- Updates all UI elements

### Search & Filtering
- Live search on home page
- Subject filtering on notes page
- URL parameter support for subject filtering

### Download System
- Simulated PDF downloads
- Download counter stored in localStorage
- Visual feedback on download

### Form Validation
- Real-time validation feedback
- Error messages for each field
- Success notifications

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile
- Flexible grid layouts
- Touch-friendly buttons

## Sample Data

The website includes 12 sample notes across 6 subjects:
- Maths (2 notes)
- C Programming (2 notes)
- DBMS (2 notes)
- Java (2 notes)
- Physics (2 notes)
- Computer Graphics (2 notes)

## Browser Support

- Chrome/Chromium 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is for educational purposes only.
