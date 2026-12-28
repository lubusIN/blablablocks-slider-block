const path = require( 'path' );
const CopyPlugin = require( 'copy-webpack-plugin' ); // eslint-disable-line import/no-extraneous-dependencies
const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );

module.exports = {
	...defaultConfig,
	plugins: [
		...defaultConfig.plugins,
		// Copy Swiper's CSS directly so rtlcss does not double-flip its built-in .swiper-rtl rules.
		new CopyPlugin( {
			patterns: [
				{
					from: path.resolve(
						__dirname,
						'node_modules/swiper/swiper-bundle.min.css'
					),
					to: path.resolve(
						__dirname,
						'build/slider/swiper-bundle.min.css'
					),
				},
			],
		} ),
	],
	optimization: {
		...defaultConfig.optimization,
		usedExports: true, // Enables tree shaking
		minimize: true, // Minimizes final bundle
	},
};
