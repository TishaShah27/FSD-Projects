# Team Onboarding Template

A basic Express.js application template designed for team onboarding with a welcoming dashboard page.

## Features

- **Welcome Dashboard**: Beautiful `/home` route with team greeting
- **Navigation Ready**: Placeholder routes for future expansion
- **Professional Design**: Clean, responsive interface
- **Error Handling**: 404 and 500 error pages
- **Easy to Extend**: Perfect base for future web applications

## Installation

1. Navigate to the project directory:
   ```bash
   cd team-onboarding-template
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Start the server:
   ```bash
   npm start
   ```

2. Open your browser and visit:
   - Main Dashboard: http://localhost:3000/home
   - Root redirects to home: http://localhost:3000/

## Available Routes

- `/` - Redirects to /home
- `/home` - Main dashboard with team welcome message
- `/about` - About team page (placeholder)
- `/projects` - Projects overview (placeholder)
- `/contact` - Contact information (placeholder)

## Customization

This template is designed to be easily customizable:

1. **Styling**: Modify the inline CSS in `server.js` or create external stylesheets
2. **Content**: Update the welcome messages and dashboard content
3. **Routes**: Add new routes for your specific application needs
4. **Database**: Add database connections as needed
5. **Authentication**: Implement user authentication systems

## Project Structure

```
team-onboarding-template/
├── server.js          # Main Express application
├── package.json       # Node.js dependencies and scripts
└── README.md          # This file
```

## Future Enhancements

This template can serve as the base for:
- User authentication systems
- Project management dashboards
- Team collaboration tools
- Resource management systems
- API endpoints for mobile apps

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **HTML5** - Frontend structure
- **CSS3** - Styling with gradients and responsive design

## License

ISC License - Feel free to use this template for your team projects!