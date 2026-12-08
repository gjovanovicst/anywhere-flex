import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sass from 'sass';

const root = process.cwd();
const sourceRoot = path.join(root, 'src/styles/lib');
const distRoot = path.join(root, 'dist/lib');
const themeSource = path.join(sourceRoot, 'themes');

fs.rmSync(path.join(root, 'dist'), { recursive: true, force: true });
fs.mkdirSync(path.join(distRoot, 'themes'), { recursive: true });

const entry = path.join(sourceRoot, 'anywhere-flex.scss');
const expanded = sass.compile(entry, { style: 'expanded', sourceMap: false });
fs.writeFileSync(path.join(distRoot, 'anywhere-flex.css'), `${expanded.css}\n`);

const compressed = sass.compile(entry, { style: 'compressed', sourceMap: false });
fs.writeFileSync(path.join(distRoot, 'anywhere-flex.min.css'), `${compressed.css}\n`);

for (const file of fs.readdirSync(themeSource).filter((name) => name.endsWith('.scss')).sort()) {
    const base = file.replace(/\.scss$/, '');
    const result = sass.compile(path.join(themeSource, file), { style: 'expanded', sourceMap: true });
    fs.writeFileSync(path.join(distRoot, 'themes', `${base}.css`), `${result.css}\n\n/*# sourceMappingURL=${base}.css.map */\n`);
    const sourceMap = result.sourceMap;
    sourceMap.file = `${base}.css`;
    sourceMap.sources = sourceMap.sources.map((source) => {
        if (source.startsWith('file:')) {
            return path.relative(path.join(distRoot, 'themes'), fileURLToPath(source)).replaceAll('\\', '/');
        }
        return source;
    });
    fs.writeFileSync(path.join(distRoot, 'themes', `${base}.css.map`), JSON.stringify(sourceMap));
}

fs.cpSync(sourceRoot, path.join(distRoot, 'scss'), {
    recursive: true,
    filter: (source) => fs.statSync(source).isDirectory() || source.endsWith('.scss'),
});

fs.copyFileSync(path.join(root, 'docs/lib/README.md'), path.join(distRoot, 'README.md'));
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(distRoot, 'LICENSE'));

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
for (const key of ['devDependencies', 'dependencies', 'scripts', 'main']) delete manifest[key];
fs.writeFileSync(path.join(distRoot, 'package.json'), `${JSON.stringify(manifest, null, 4)}\n`);

console.log(`Built ${path.relative(root, distRoot)} with Sass.`);
