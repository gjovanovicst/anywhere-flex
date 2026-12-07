'use strict';

let gulp = require('gulp');
let clean = require('gulp-clean');

gulp.task('copy-lib-meta', function () {
    return gulp
        .src(['docs/lib/README.md', 'LICENSE', 'package.json'])
        .pipe(gulp.dest('dist/lib'));
});

gulp.task('copy-lib-scss', function () {
    return gulp
        .src('src/styles/lib/**/*.scss', { base: 'src/styles/lib' })
        .pipe(gulp.dest('dist/lib/scss'));
});

gulp.task('copy-lib', gulp.series('copy-lib-meta', 'copy-lib-scss'));

gulp.task('clean-dist', function () {
    return gulp.src('dist', { read: false, allowEmpty: true }).pipe(clean());
});

