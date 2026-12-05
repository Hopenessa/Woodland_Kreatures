import { Theme } from "../../styles/Theme";
import styled from "styled-components";
import { LinkButton } from "../Shared/Button";
export const CreaturesSection = styled.section`
  padding: 21px 0 44px;
  background: radial-gradient(
    ellipse at 50% 35%,
    ${Theme.colors.galleryGlow} 0%,
    ${Theme.colors.gallery} 68%,
    ${Theme.colors.galleryDeep} 100%
  );
  @media (max-width: 600px) {
    padding: 30px 0 50px;
  }
`;
export const Title = styled.h2`
  font-size: clamp(36px, 4.15vw, 58px);
  text-align: center;
  line-height: 1.2;
  margin-bottom: 8px;
`;
export const Gallery = styled.div`
  max-width: 460px;
  margin-inline: auto;
`;
export const Viewport = styled.div`
  padding: 4px;
  overflow: hidden;
`;
const slideGap = 18;

export const Track = styled.div<{ $index: number; $animated: boolean }>`
  display: flex;
  gap: ${slideGap}px;
  transform: translate3d(
    calc(${({ $index }) => -$index * 100}% - ${({ $index }) => $index * slideGap}px),
    0,
    0
  );
  transition: ${({ $animated }) => ($animated ? "transform 420ms cubic-bezier(.22, .61, .36, 1)" : "none")};
  > figure { flex: 0 0 100%; }
`;
export const Card = styled.figure`
  min-width: 0;
`;
export const ImageButton = styled.button`
  display: block;
  width: 100%;
  border: 0;
  padding: 0;
  background: ${Theme.colors.photoMat};
  cursor: zoom-in;
  &:focus-visible {
    outline-offset: -5px;
  }
`;
type CropProps = { $position: string; $mobilePosition?: string; $fit: "cover" | "contain" };
export const Image = styled.img<CropProps>`
  height: clamp(240px, min(30vw, 40svh), 440px);
  object-fit: ${({ $fit }) => $fit};
  background: ${Theme.colors.photoMat};
  object-position: ${({ $position }) => $position};
  border: 1px solid ${Theme.colors.photoEdge};
  @media (max-width: 759px) {
    height: auto;
    aspect-ratio: 4 / 5;
    object-position: ${({ $position, $mobilePosition }) => $mobilePosition ?? $position};
  }
`;
export const Name = styled.figcaption`
  font-size: clamp(20px, 2vw, 27px);
  color: ${Theme.colors.cream};
  text-align: center;
  margin-top: 6px;
  line-height: 1.3;
`;
export const Showcase = styled.ul`
  display: grid;
  grid-template-columns: minmax(0, 2.45fr) repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(14px, 2vw, 29px);
  margin: 0;
  padding: 0;
  list-style: none;
  > li { min-width: 0; }
  > li:first-child img { aspect-ratio: 4 / 3; }
  > li:first-child figcaption { font-size: clamp(24px, 2.15vw, 31px); }
`;
export const ShowcaseImage = styled(Image)<{ $ratio?: string }>`
  height: auto;
  aspect-ratio: ${({ $ratio }) => $ratio ?? "2 / 3"};
`;
export const CarouselControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 5px;
`;
export const Arrow = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid ${Theme.colors.photoEdge};
  border-radius: 50%;
  background: transparent;
  svg {
    width: 12px;
    height: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
  }
  &:hover { color: ${Theme.colors.sage}; border-color: ${Theme.colors.sage}; }
  &:focus-visible { outline-offset: 3px; }
`;
export const GalleryActions = styled.div<{ $below?: boolean }>`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: stretch;
  gap: 10px 14px;
  margin: ${({ $below }) => $below ? "clamp(16px, 2vw, 24px) auto 0" : "0 auto clamp(20px, 2.5vw, 32px)"};
  & > * { gap: 10px; }
  svg {
    flex-shrink: 0;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.15;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  @media (max-width: 530px) {
    display: grid;
    width: min(100%, 340px);
  }
`;
export const SlideCount = styled.span`
  color: #d3dac9;
  font-size: 20px;
  font-weight: 500;
  min-width: 4ch;
  text-align: center;
  font-variant-numeric: lining-nums tabular-nums;
`;
export const CollectionToggle = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 7px clamp(14px, 2vw, 24px);
  border: 1px solid #b4c9ad99;
  background: #10232080;
  color: ${Theme.colors.cream};
  font-size: clamp(20px, 1.8vw, 24px);
  line-height: 1.2;
  font-weight: 600;
  &:hover, &[aria-expanded="true"] {
    background: #b4c9ad19;
    border-color: ${Theme.colors.sage};
  }
`;
export const CollectionGrid = styled.ul`
  margin: clamp(18px, 2vw, 26px) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  &[hidden] { display: none; }
  @media (max-width: 700px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
`;
export const CollectionImage = styled(Image)`
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-position: ${({ $position, $mobilePosition }) => $mobilePosition ?? $position};
`;
export const Introduction = styled.p`
  max-width: 800px;
  margin: 0 auto 24px;
  color: #d3dac9;
  text-align: center;
  font-size: clamp(19px, 1.9vw, 25px);
  line-height: 1.4;
`;

export const SectionDivider = styled.div`
  margin: 0 auto 12px;
`;
export const ShopButton = styled(LinkButton)`
  font-size: clamp(20px, 1.8vw, 24px);
  min-height: 46px;
  font-weight: 600;
  text-align: center;
  padding-inline: clamp(13px, 3vw, 30px);
  background: #f0edde;
  color: ${Theme.colors.galleryDeep};
  border-color: #f0edde;
  transition: background 180ms ease, border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease;
  &:hover, &:focus-visible {
    background: ${Theme.colors.sage};
    color: ${Theme.colors.galleryDeep};
    border-color: ${Theme.colors.sage};
    transform: translateY(-2px);
    box-shadow: 0 5px 14px #001c194d;
  }
  &:active { transform: translateY(0); box-shadow: none; }
  @media (prefers-reduced-motion: reduce) { &:hover, &:focus-visible { transform: none; } }
`;
