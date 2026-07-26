# ApexMentor AI

An adaptive technical interview platform that simulates real software engineering interviews using AI. ApexMentor helps users practice coding, system design, and behavioral interviews while tracking progress across multiple sessions.

The platform adjusts interview difficulty based on previous responses, evaluates communication and problem-solving skills, and generates personalized learning plans after each interview.

---

## Features

- Adaptive interview flow based on candidate performance
- Coding, System Design, and Behavioral interview modes
- Company-specific interview tracks
- Multiple interviewer personas (Warm Mentor, Bar Raiser, Startup CTO)
- Live evaluation with feedback on:
  - Correctness
  - Time & Space Complexity
  - Communication
  - Problem Solving
- Skill graph and progress tracking
- Interview replay (Interview Time Machine)
- Code Diff Viewer for solution comparison
- Personalized study roadmap
- XP, achievements, and streak tracking
- Session export (PDF, Markdown, JSON, TXT)
- Keyboard shortcuts and command palette

---

## Supported Interview Tracks

- Google
- Meta
- Amazon
- Microsoft
- OpenAI
- Anthropic
- Netflix
- Uber
- Stripe
- NVIDIA
- Airbnb
- Palantir

---

## Tech Stack

### Frontend

- React
- TypeScript
- Tailwind CSS
- Monaco Editor
- Framer Motion
- Recharts

### Backend

- Node.js
- Express.js

### AI

- Google Gemini API
- Structured JSON generation
- Retrieval-Augmented Generation (RAG)

---

## Project Structure

```
src/
├── components/
├── pages/
├── hooks/
├── services/
├── utils/
├── assets/
└── types/
```

---

## How It Works

1. Start a new interview session.
2. Select the target company, role, and interview type.
3. Complete a short calibration round.
4. Solve interview questions in the built-in editor.
5. Receive AI-generated feedback and follow-up questions.
6. Review performance using the Interview Time Machine.
7. Export the session report or continue with the next interview.

---

## Running Locally

Clone the repository:

```bash
git clone https://github.com/your-username/apexmentor-ai.git
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Screenshots

Add screenshots of:

- Landing Page
- Interview Setup
- Coding Workspace
- Interview Time Machine
- Performance Dashboard

---

## Future Improvements

- Voice-based interviews
- Video interview simulation
- Resume analysis
- Team mock interviews
- Mobile application
- Additional company-specific interview tracks

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss the proposed improvements.

---

## License

This project is released under the MIT License.

---

## Authors

Developed as part of a technical interview preparation platform focused on adaptive AI coaching and long-term skill improvement.
