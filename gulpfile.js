// gulpfile.js
import gulp from "gulp";
import shell from "gulp-shell";

// Default Gulp task: run Parcel to build and serve the project
gulp.task(
  "default",
  shell.task([
    "npx parcel index.html", // replace index.html with your entry file
  ]),
);

// Test task: run Mocha tests
gulp.task("test", shell.task(["npx mocha"]));

// Cypress test task
gulp.task("cypress", shell.task(["npx cypress run"]));
