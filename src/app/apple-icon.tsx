import { ImageResponse } from 'next/og';

import { iconDataUrl } from '@/lib/logoMarkup';
import { color } from '@/lib/tokens';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: color('background'),
      }}
    >
      {}
      <img
        src={iconDataUrl(color('brand-ink'), color('brand-wing'))}
        width={136}
        height={136}
        alt=""
      />
    </div>,
    size
  );
}
