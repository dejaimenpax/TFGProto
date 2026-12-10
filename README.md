# MatemAPI

Full-stack web platform for primary-school maths practice, built as my Computer Engineering
final-year project (TFG) at Universidad Rey Juan Carlos between December 2022 and December 2023.
Students solve exercises generated with new random values every time, get immediate feedback and
climb a class ranking; teachers decide which exercises their class sees and follow each student's
progress.

<p align="center">
  <img src="docs/screenshots/exercise-geometry.png" width="720" alt="Geometry exercise: how many of these triangles are right triangles?">
</p>

## Features

- **17 exercise generators** across the four blocks of the primary maths curriculum: numbers and
  operations, measurement, geometry and spatial orientation, and data handling. Each exercise is a
  class that builds its own random statement (numbers, figures, coordinates) and grades the answer,
  including decimal answers and partial credit.
- **Three roles** (student, teacher, admin) with JWT authentication and role-based authorisation
  middleware on every protected endpoint.
- **Teacher area** to manage the class, enable or hide exercises and open any student's statistics.
- **Per-block statistics** and a **class ranking** for students.

| Choose a block | Student statistics |
|---|---|
| <img src="docs/screenshots/blocks.png" alt="Exercise blocks"> | <img src="docs/screenshots/student-stats.png" alt="Student statistics per block"> |

| Class ranking | Teacher area |
|---|---|
| <img src="docs/screenshots/ranking.png" alt="Class ranking"> | <img src="docs/screenshots/teacher-dashboard.png" alt="Teacher area with student list"> |

## Architecture

```
React 18 SPA  ──REST + JWT──▶  Node.js / Express API  ──Mongoose──▶  MongoDB
newfront/                      NewBack/
  services/ (axios)              routes → middlewares (JWT, roles) → controllers → models
  components/Exercises           Clases_back/: one class per exercise, extending EjGenerico
  components/UserBoards          serves the built front end as static files
```

Front end and back end each ship with a Dockerfile and were deployed on Fly.io.

## Try it locally

The demo mode starts an in-memory MongoDB, seeds the exercise catalogue and a sample class, and
needs no database account.

```bash
cd newfront && npm install --legacy-peer-deps && npm run build
cp -r build ../NewBack/build
cd ../NewBack && npm install && npm run demo
# open http://localhost:8080 — teacher "lucia" or student "sara", password "demo1234"
```

The statistics shown for the demo class are sample data. To run against a real database, copy
`NewBack/.env.example` to `.env`, set `MONGODB_URI` and `JWT_SECRET`, and use `npm start`.

## Development history

Built over a year with feature branches and 30 merged pull requests, iterating on feedback from
review sessions with the project supervisor. The commit history is the original one; later
maintenance (README, screenshots, demo mode, configuration through environment variables) is in
separate, dated commits.

## License

MIT
