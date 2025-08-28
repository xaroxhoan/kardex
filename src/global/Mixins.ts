import { css } from 'styled-components';

const FLEX_C = css`
  display: flex;
  flex-direction: column;
`;

/**
 * @description 'FLEX'
 * @direction 'R'ow
 * @align 'C'enter
 * @justify 'C'enter
 */
export const FLEX_RCC = css`
  display: flex;
  justify-content: center;
  align-items: center;
`;

/**
 * @description 'FLEX'
 * @direction 'R'ow
 * @align 'C'enter
 * @justify Space-'B'etween
 */
export const FLEX_RCB = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * @description 'FLEX'
 * @direction 'R'ow
 * @align 'C'enter
 * @justify Space-'A'round
 */
export const FLEX_RCA = css`
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

/**
 * @description 'FLEX'
 * @direction 'R'ow
 * @align 'C'enter
 * @justify 'S'tart
 */
export const FLEX_RCS = css`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`;

/**
 * @description 'FLEX'
 * @direction 'R'ow
 * @align 'C'enter
 * @justify 'S'tart
 */
export const FLEX_RSS = css`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
`;

/**
 * @description 'FLEX'
 * @direction 'R'ow
 * @align 'C'enter
 * @justify 'S'tart
 */
export const FLEX_RSC = css`
  display: flex;
  justify-content: center;
  align-items: flex-start;
`;

/**
 * @description 'FLEX'
 * @direction 'R'ow
 * @align 'C'enter
 * @justify 'E'nd
 */
export const FLEX_RCE = css`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

/**
 * @description 'FLEX'
 * @direction 'C'olumn
 * @align 'C'enter
 * @justify 'C'enter
 */
export const FLEX_CCC = css`
  ${FLEX_C};
  justify-content: center;
  align-items: center;
`;

/**
 * @description 'FLEX'
 * @direction 'C'olumn
 * @align 'S'
 * @justify 'S'enter
 */
export const FLEX_CSS = css`
  ${FLEX_C};
  justify-content: center;
  align-items: center;
`;

export const InputBorder = css`
  border: 1px solid transparent !important;

  &:focus {
    border: 1px solid var(--primary-color) !important;
  }
`;
