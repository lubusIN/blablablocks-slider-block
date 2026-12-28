/**
 * Swiper dependencies
 */
import { Swiper } from 'swiper';
import {
	Autoplay,
	EffectFade,
	Keyboard,
	Navigation,
	Pagination,
	A11y,
} from 'swiper/modules'; // eslint-disable-line

/**
 * Get device-specific settings for Swiper.
 *
 * @param {Object}  options      - Configuration options for the slider.
 * @param {string}  deviceType   - The current editor device type (Desktop, Tablet, Mobile).
 * @param {boolean} isFadeEffect - Whether the fade effect is enabled.
 * @param {Element} container    - The HTML container element for the Swiper.
 * @return {Object} Device-specific Swiper settings.
 */
function getDeviceSettings( options, deviceType, isFadeEffect, container ) {
	const defaultSettings = {
		Desktop: { slidesPerView: 3, spaceBetween: 30 },
		Tablet: { slidesPerView: 2, spaceBetween: 20 },
		Mobile: { slidesPerView: 1, spaceBetween: 10 },
	};

	const deviceSettings =
		defaultSettings[ deviceType ] || defaultSettings.Desktop;
	const slidesPerView =
		options.slidesPerViewMode === 'auto'
			? 'auto'
			: options?.slidesPerView?.[ deviceType.toLowerCase() ] ??
			  deviceSettings.slidesPerView;

	return {
		slidesPerView: isFadeEffect ? 1 : slidesPerView,
		spaceBetween:
			options?.slidesSpacing?.[ deviceType.toLowerCase() ] ??
			deviceSettings.spaceBetween,
		pagination: {
			enabled: options?.pagination?.[ deviceType.toLowerCase() ] ?? false,
			clickable: true,
		},
		navigation: {
			enabled: options?.navigation?.[ deviceType.toLowerCase() ] ?? false,
			nextEl: container.querySelector( '.swiper-button-next' ),
			prevEl: container.querySelector( '.swiper-button-prev' ),
		},
	};
}

/**
 * Detect whether the slider container is rendered in an RTL context.
 * Uses the container's own document/window so it works inside the block editor iframe.
 *
 * @param {Element} container - The HTML container element for the Swiper.
 * @return {boolean} True when the container resolves to RTL direction.
 */
function isRtlContainer( container ) {
	if ( ! container ) {
		return false;
	}

	const dirEl =
		typeof container.closest === 'function'
			? container.closest( '[dir]' )
			: null;
	const explicitDir = dirEl?.getAttribute?.( 'dir' )?.toLowerCase();

	if ( explicitDir === 'rtl' || explicitDir === 'ltr' ) {
		return explicitDir === 'rtl';
	}

	const ownerDoc = container.ownerDocument;
	const ownerView = ownerDoc?.defaultView;

	if ( ownerView?.getComputedStyle ) {
		const computedDir = ownerView
			.getComputedStyle( container )
			?.direction?.toLowerCase();
		if ( computedDir === 'rtl' || computedDir === 'ltr' ) {
			return computedDir === 'rtl';
		}
	}

	return ownerDoc?.documentElement?.dir?.toLowerCase() === 'rtl';
}

/**
 * Initialize the Swiper slider.
 *
 * @param {Element} container  - The HTML container element for the Swiper.
 * @param {Object}  options    - Configuration options for the slider.
 * @param {string}  deviceType - The current editor device type (Desktop, Tablet, Mobile).
 * @param {boolean} isEditor   - Whether the slider is initialized in the editor.
 *
 * @return {Object} Returns the initialized Swiper instance.
 */
export function SwiperInit(
	container,
	options = {},
	deviceType = 'Desktop',
	isEditor = false
) {
	const isFadeEffect = options.effects === 'fade';
	const simulateTouch = ! isEditor && ( options.simulateTouch ?? false );
	const currentDeviceSettings = getDeviceSettings(
		options,
		deviceType,
		isFadeEffect,
		container
	);

	// Base Swiper parameters
	const parameters = {
		...currentDeviceSettings,
		a11y: true,
		autoplay: {
			enabled: options.autoplay ?? true,
			delay: options.delay ?? 5000,
			pauseOnMouseEnter: true,
		},
		speed: options.speed ?? 300,
		grabCursor: simulateTouch,
		observer: true,
		observeParents: true,
		loop: options.loop ?? false,
		effect: options.effects ?? 'slide',
		fadeEffect: { crossFade: true },
		allowTouchMove: ! isEditor,
		simulateTouch,
		createElements: true,
		setWrapperSize: true,
		modules: [
			Autoplay,
			Keyboard,
			Navigation,
			Pagination,
			EffectFade,
			A11y,
		],
	};

	// Add breakpoints and universal settings if not in the editor
	if ( ! isEditor ) {
		parameters.breakpoints = {
			320: getDeviceSettings(
				options,
				'Mobile',
				isFadeEffect,
				container
			),
			480: getDeviceSettings(
				options,
				'Mobile',
				isFadeEffect,
				container
			),
			768: getDeviceSettings(
				options,
				'Tablet',
				isFadeEffect,
				container
			),
			1024: getDeviceSettings(
				options,
				'Desktop',
				isFadeEffect,
				container
			),
		};
	}

	// Ensure Swiper detects RTL even inside the block editor iframe.
	if (
		isRtlContainer( container ) &&
		typeof container.setAttribute === 'function'
	) {
		container.setAttribute( 'dir', 'rtl' );
	}

	const swiperInstance = new Swiper( container, parameters );

	if ( ! isEditor ) {
		container.addEventListener( 'focusin', () => {
			swiperInstance?.keyboard?.enable();
		} );

		container.addEventListener( 'focusout', () => {
			swiperInstance?.keyboard?.disable();
		} );
	}

	return swiperInstance;
}
