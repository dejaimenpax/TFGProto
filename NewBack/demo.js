// Local demo: starts an in-memory MongoDB, seeds roles, the 17 exercises and a demo class,
// then runs the real server on http://localhost:8080 (serving ./build if present).
// Demo accounts (password "demo1234"): teacher "lucia"; students "marta", "pablo", "sara", "hugo".
const fs = require("fs");
const bcrypt = require("bcryptjs");
const { MongoMemoryServer } = require("mongodb-memory-server");

(async () => {
  const mongod = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongod.getUri("matemapi");
  process.env.JWT_SECRET = process.env.JWT_SECRET || "demo-only-secret";

  const db = require("./app/models");
  await db.mongoose.connect(process.env.MONGODB_URI);

  const roles = {};
  for (const name of ["user", "teacher", "admin"]) roles[name] = await new db.role({ name }).save();

  // The exercise catalogue lives in the seeding block of server.js.
  const src = fs.readFileSync(`${__dirname}/server.js`, "utf8");
  const re = /new Exercise\((\{[\s\S]*?\})\)\.save/g;
  let m;
  while ((m = re.exec(src))) await new db.exercise(eval("(" + m[1] + ")")).save();

  const password = bcrypt.hashSync("demo1234", 8);
  const zeros = [0, 0, 0, 0];
  await new db.user({
    username: "lucia", password, teacher: "lucia", flag_ranking: true, roles: [roles.teacher._id],
    submitted: zeros, correct: zeros, incorrect: zeros, scores: zeros, averages: zeros,
  }).save();

  // [submitted, correct] per block
  const students = {
    marta: [[14, 12], [10, 9], [8, 6], [6, 6]],
    pablo: [[12, 8], [9, 6], [7, 5], [5, 3]],
    sara: [[16, 15], [12, 11], [9, 8], [7, 7]],
    hugo: [[8, 5], [6, 3], [5, 2], [4, 2]],
  };
  for (const [username, blocks] of Object.entries(students)) {
    await new db.user({
      username, password, teacher: "lucia", roles: [roles.user._id],
      submitted: blocks.map(([s]) => s),
      correct: blocks.map(([, c]) => c),
      incorrect: blocks.map(([s, c]) => s - c),
      scores: blocks.map(([, c]) => c * 10),
      averages: blocks.map(([s, c]) => +((c / s) * 10).toFixed(2)),
    }).save();
  }

  require("./server.js");
})();
