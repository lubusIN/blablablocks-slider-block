<?php

/**
 * Plugin Name:       Slider and Carousel Block – Responsive, Accessible
 * Plugin URI:        https://lubus.in/blablablocks-slider-block
 * Description:       Slider Block is a WordPress plugin built specifically for the Block Editor, allowing you to create responsive sliders effortlessly.
 * Requires at least: 6.6
 * Requires PHP:      7.4
 * Version:           1.4.0
 * Author:            Lubus
 * Author URI:        https://lubus.in
 * License:           MIT
 * License URI:       https://www.gnu.org/licenses/MIT
 * Text Domain:       blablablocks-slider-block
 *
 * @package blablablocks-slider-block
 */

if (! defined('ABSPATH')) {
	exit; // Exit if accessed directly.
}

/**
 * Registers the block using the metadata loaded from the `block.json` file.
 * Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 */
function blabslbl_slider_block_init()
{
	$swiper_css_path = __DIR__ . '/build/slider/swiper-bundle.min.css';

	wp_register_style(
		'blablablocks-slider-swiper',
		plugin_dir_url(__FILE__) . 'build/slider/swiper-bundle.min.css',
		[],
		file_exists($swiper_css_path) ? (string) filemtime($swiper_css_path) : '1.4.0'
	);

	register_block_type(__DIR__ . '/build/slider');
	register_block_type(__DIR__ . '/build/slide');
}
add_action('init', 'blabslbl_slider_block_init');

/**
 * Enqueue editor assets for the slider block.
 */
function blabslbl_slider_enqueue_editor_assets()
{
	wp_localize_script(
		'blablablocks-slider-editor-script',
		'BlablablocksData',
		[
			'assetsUrl' => plugin_dir_url(__FILE__) . 'assets',
		]
	);
}
add_action('enqueue_block_editor_assets', 'blabslbl_slider_enqueue_editor_assets');
