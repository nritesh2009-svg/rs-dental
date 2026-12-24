import {EMBEDDED_ASSETS} from '../data/embeddedAssets';

interface BrandLogoProps {
  className?: string;
}

/**
 * Clinic logo rendered from a base64 SVG data URI recreated faithfully from the
 * glowing red tooth emblem on the R.S. Multispeciality Dental Clinic signboard.
 */
export function BrandLogo({className = 'h-8 w-7'}: BrandLogoProps) {
  return (
    <img
      src={EMBEDDED_ASSETS.logoMark}
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}
