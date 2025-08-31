# Modern Portfolio Website

A beautiful, responsive portfolio website built with React.js, featuring modern design, smooth animations, and dark/light theme support.

## 🚀 Features

- **Modern Design**: Clean and professional layout with gradient accents
- **Responsive**: Fully responsive design that works on all devices
- **Dark/Light Theme**: Toggle between dark and light themes
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **Interactive Sections**: Hero, About, Skills, Projects, Experience, and Contact
- **Contact Form**: Functional contact form with validation
- **Smooth Scrolling**: Seamless navigation between sections
- **SEO Optimized**: Meta tags and semantic HTML structure

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **React Scroll** - Smooth scrolling navigation
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **Responsive Design** - Mobile-first approach

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation component
│   ├── Hero.js            # Hero section
│   ├── About.js           # About section
│   ├── Skills.js          # Skills section
│   ├── Projects.js        # Projects section
│   ├── Experience.js      # Experience section
│   ├── Contact.js         # Contact section
│   └── Footer.js          # Footer component
├── styles/
│   ├── App.css            # Global styles
│   ├── index.css          # Base styles
│   ├── Navbar.css         # Navigation styles
│   ├── Hero.css           # Hero section styles
│   ├── About.css          # About section styles
│   ├── Skills.css         # Skills section styles
│   ├── Projects.css       # Projects section styles
│   ├── Experience.css     # Experience section styles
│   ├── Contact.css        # Contact section styles
│   └── Footer.css         # Footer styles
├── App.js                 # Main app component
└── index.js               # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📝 Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.js`):
   - Update name, title, and description
   - Modify social media links

2. **About Section** (`src/components/About.js`):
   - Update personal information
   - Modify skills and percentages

3. **Projects Section** (`src/components/Projects.js`):
   - Add your own projects
   - Update project links and descriptions

4. **Experience Section** (`src/components/Experience.js`):
   - Update work experience and education
   - Modify achievements and technologies

5. **Contact Section** (`src/components/Contact.js`):
   - Update contact information
   - Modify social media links

### Styling

The website uses CSS custom properties for easy theming. Main color variables are defined in `src/App.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #f59e0b;
  --text-primary: #1f2937;
  --bg-primary: #ffffff;
  /* ... more variables */
}
```

### Adding Projects

To add new projects, edit the `projects` array in `src/components/Projects.js`:

```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Project description...',
    image: '/path/to/image.jpg',
    category: 'web', // 'web', 'mobile', 'fullstack'
    technologies: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/yourusername/project',
    live: 'https://project-demo.com',
    featured: true // Set to true for featured projects
  }
];
```

## 🎨 Design Features

- **Gradient Backgrounds**: Subtle gradient overlays for visual appeal
- **Card-based Layout**: Clean card design for content sections
- **Hover Effects**: Interactive hover states throughout
- **Smooth Transitions**: CSS transitions for all interactive elements
- **Typography**: Modern typography with Inter font family
- **Icons**: Consistent icon usage with React Icons

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the portfolio, please open an issue on GitHub.

---

**Made with ❤️ using React**
