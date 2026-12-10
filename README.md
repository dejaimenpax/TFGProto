# MatemAPI

Full-stack web platform for primary-school maths practice, built as my Computer Engineering
final-year project (TFG) at Universidad Rey Juan Carlos. Students solve exercises that are generated
with new random values every time, get immediate feedback and climb a class ranking; teachers
configure which exercises their class sees and follow each student's progress.

## Features

- **17 exercise generators** across the four blocks of the primary maths curriculum: numbers and
  operations, measurement, geometry and spatial orientation, and data handling. Each exercise class
  generates its own statement and checks the answer (including decimal answers and right-triangle
  geometry with figures).
- **Three roles** (student, teacher, admin) with JWT authentication and role-based authorisation
  middleware on the API.
- **Teacher dashboard** to enable exercises per class, see statistics per student and manage users.
- **Ranking and statistics** pages for students.

## Architecture

```
React (Create React App)  ──REST/JWT──▶  Node.js + Express  ──▶  MongoDB Atlas (Mongoose)
   newfront/                                NewBack/
   auth, exercise and management services   routes → controllers → models
                                            Clases_back/: one class per exercise, extending EjGenerico
```

Both front end and back end ship with Dockerfiles and were deployed on Fly.io.

## Run locally

```bash
# back end
cd NewBack
cp .env.example .env      # MONGODB_URI, JWT_SECRET
npm install && node server.js

# front end
cd newfront
npm install && npm start
```

## Development history

Built over a year (December 2022 to December 2023) with feature branches and 30 merged pull requests,
iterating on feedback from review sessions with the project supervisor.

## License

MIT
