# Ahmed Saber - Personal Portfolio

A modern, responsive personal portfolio website built with React, Vite, and TailwindCSS. This portfolio showcases my skills in AI, automation, and full-stack development.

## 🚀 Live Demo

[View Live Portfolio](https://your-portfolio-url.com) *(Update with your actual deployment URL)*

## 📸 Screenshots

![Portfolio Screenshot](/public/screenshots/portfolio.png) *(Add your actual screenshots)*

## ✨ Features

- **Responsive Design**: Fully responsive layout that works perfectly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations and hover effects
- **Smooth Scrolling**: Seamless navigation between sections with smooth scroll behavior
- **Interactive Components**: 
  - Responsive navigation with mobile hamburger menu
  - Animated skill cards with hover effects
  - Project showcase with live demo and GitHub links
  - Contact form with client-side validation
- **Performance Optimized**: Built with Vite for fast development and optimized production builds
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: TailwindCSS
- **Icons**: Heroicons (SVG)
- **Animations**: CSS animations with Intersection Observer API
- **Form Validation**: Custom React validation logic

## 📁 Project Structure

```
portfolio-react/
├── public/
│   └── screenshots/          # Portfolio screenshots
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Navigation component
│   │   ├── About.jsx         # About section
│   │   ├── Skills.jsx        # Skills showcase
│   │   ├── Projects.jsx      # Projects gallery
│   │   └── Contact.jsx       # Contact form
│   ├── App.jsx               # Main app component
│   ├── index.css             # Global styles with TailwindCSS
│   └── main.jsx              # App entry point
├── tailwind.config.js        # TailwindCSS configuration
├── postcss.config.js         # PostCSS configuration
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio-react.git
   cd portfolio-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the portfolio

### Building for Production

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory, ready for deployment.

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

1. **About Section** (`src/components/About.jsx`):
   - Name and title
   - Bio description
   - Social media links

2. **Skills** (`src/components/Skills.jsx`):
   - Add/remove skills
   - Update skill levels and descriptions
   - Modify skill icons and colors

3. **Projects** (`src/components/Projects.jsx`):
   - Add your projects
   - Update project descriptions and technologies
   - Add project images and links

4. **Contact** (`src/components/Contact.jsx`):
   - Update contact information
   - Modify form validation rules if needed

### Styling

The project uses TailwindCSS for styling. You can customize:

- **Colors**: Update the color scheme in `tailwind.config.js`
- **Animations**: Modify animation keyframes in the config file
- **Typography**: Change fonts and text styles
- **Spacing**: Adjust padding, margins, and layout spacing

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/App.jsx`
3. Add navigation link in `src/components/Navbar.jsx`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Performance Features

- **Code Splitting**: Automatic code splitting with Vite
- **Image Optimization**: Optimized images for web
- **Lazy Loading**: Intersection Observer for scroll animations
- **Minimal Bundle**: Tree-shaking and dead code elimination

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json
3. Run: `npm run deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add some feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

**Ahmed Saber**
- Email: ahmed@example.com
- GitHub: [@ahmedsaber](https://github.com/ahmedsaber)
- LinkedIn: [Ahmed Saber](https://linkedin.com/in/ahmedsaber)

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [TailwindCSS](https://tailwindcss.com/) - CSS framework
- [Heroicons](https://heroicons.com/) - Icon library
- [Unsplash](https://unsplash.com/) - Stock images

---

⭐ **Star this repository if you found it helpful!**