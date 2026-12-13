// Copies the browser build of reveal.js from node_modules into vendor/reveal.js.
//
// The decks load reveal.js with plain <script>/<link> tags and GitHub Pages
// serves this repository as-is (no build step), so the files have to be
// committed. To upgrade reveal.js:
//
//   npm install reveal.js@latest
//   npm run vendor
//   git add -A vendor package.json package-lock.json
//
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join( dirname( fileURLToPath( import.meta.url ) ), '..' );
const pkg = join( root, 'node_modules', 'reveal.js' );
const dest = join( root, 'vendor', 'reveal.js' );

if( !existsSync( pkg ) ) {
	console.error( 'node_modules/reveal.js is missing - run "npm install" first.' );
	process.exit( 1 );
}

rmSync( dest, { recursive: true, force: true } );
mkdirSync( dest, { recursive: true } );

// Only what a <script>/<link> tag can use: skip ES modules and type definitions.
cpSync( join( pkg, 'dist' ), dest, {
	recursive: true,
	filter: ( src ) => !/\.(mjs|d\.ts|map)$/.test( src ) && !/[\\/]utils$/.test( src ),
} );
cpSync( join( pkg, 'LICENSE' ), join( dest, 'LICENSE' ) );

const { version } = JSON.parse( readFileSync( join( pkg, 'package.json' ), 'utf8' ) );
writeFileSync( join( dest, 'VERSION' ), version + '\n' );
console.log( `vendor/reveal.js is now reveal.js ${version}` );
