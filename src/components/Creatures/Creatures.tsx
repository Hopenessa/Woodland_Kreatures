import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "../Shared/Container";
import WoodlandDivider from "../Shared/WoodlandDivider/WoodlandDivider";
import ShopLink from "../Shared/ShopLink";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { creatures, type Creature } from "./creatures.data";
import ImageViewer from "./ImageViewer/ImageViewer";
import {
  CreaturesSection,
  Title,
  SectionDivider,
  ShopButton,
  Introduction,
  Gallery,
  Viewport,
  Track,
  Card,
  Image,
  ImageButton,
  Name,
  Arrow,
  GalleryActions,
  SlideCount,
  CollectionToggle,
  CollectionGrid,
  CollectionImage,
  Showcase,
  ShowcaseImage,
  CarouselControls,
} from "./Creatures.styles";

const CLONES = 1;
const photoLabel = (creature: Creature) =>
  creature.name ? `View ${creature.name} photograph` : `View photograph: ${creature.alt}`;
const featured = ["aristotle-and-skye", "cameo", "flannery"].map(
  id => creatures.find(creature => creature.id === id)!,
);
const slides = [
  ...creatures.slice(-CLONES),
  ...creatures,
  ...creatures.slice(0, CLONES),
];

export default function Creatures() {
  const [showCollection, setShowCollection] = useState(false);
  const [selected, setSelected] = useState<Creature | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [slide, setSlide] = useState({ index: CLONES, animated: false });
  const collectionToggle = useRef<HTMLButtonElement>(null);
  const moving = useRef(false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const mobile = useMediaQuery("(max-width: 759px)");
  const firstCreature = (slide.index - CLONES + creatures.length) % creatures.length;
  const openCreature = (creature: Creature, button: HTMLButtonElement) => {
    opener.current = button;
    setSelected(creature);
  };

  const finishSlide = useCallback(() => {
    moving.current = false;
    setSlide((current) => ({
      index:
        CLONES +
        ((current.index - CLONES + creatures.length) % creatures.length),
      animated: false,
    }));
  }, []);

  const move = useCallback(
    (direction: number) => {
      if (moving.current) return;
      if (reducedMotion) {
        setSlide((current) => ({
          index:
            CLONES +
            ((current.index - CLONES + direction + creatures.length) %
              creatures.length),
          animated: false,
        }));
        return;
      }
      moving.current = true;
      setSlide((current) => ({
        index: current.index + direction,
        animated: true,
      }));
    },
    [reducedMotion],
  );

  useEffect(() => {
    if (!slide.animated) return;
    if (!mobile || reducedMotion) { finishSlide(); return; }
    const fallback = window.setTimeout(finishSlide, 500);
    return () => window.clearTimeout(fallback);
  }, [slide, finishSlide, mobile, reducedMotion]);

  return (
    <CreaturesSection id="creatures">
      <Container>
        <SectionDivider><WoodlandDivider /></SectionDivider>
        <Title>The Creatures</Title>
        <Introduction>
          A field album of {creatures.length} handcrafted woodland creatures.
          Look closely for tiny keys, stitched hats and translucent wings.
        </Introduction>
        <GalleryActions>
          <ShopButton as={ShopLink}>
            Shop available pieces on Etsy
          </ShopButton>
        </GalleryActions>
        {mobile ? (
          <Gallery
            role="region"
            aria-label="Woodland creatures gallery"
            aria-roledescription="carousel"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                move(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}
          >
            <Viewport>
              <Track
                $index={slide.index}
                $animated={slide.animated}
                onTransitionEnd={(event) => {
                  if (
                    event.target === event.currentTarget &&
                    event.propertyName === "transform"
                  )
                    finishSlide();
                }}
              >
                {slides.map((creature, index) => (
                  <Card
                    key={`${creature.id}-${index}`}
                    aria-hidden={index !== slide.index}
                  >
                    <ImageButton
                      type="button"
                      aria-label={photoLabel(creature)}
                      aria-haspopup="dialog"
                      tabIndex={index === slide.index ? 0 : -1}
                      onClick={(event) => openCreature(creature, event.currentTarget)}
                    >
                      <Image
                        src={creature.thumbnail ?? creature.image}
                        alt={creature.alt}
                        $position={creature.position}
                        $mobilePosition={creature.portraitPosition}
                        $fit={creature.fit ?? "cover"}
                        loading="lazy"
                        draggable={false}
                      />
                    </ImageButton>
                    {creature.name && <Name>{creature.name}</Name>}
                  </Card>
                ))}
              </Track>
            </Viewport>
            <CarouselControls>
              <Arrow
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous creatures"
              >
                <svg viewBox="0 0 24 44" aria-hidden="true">
                  <path d="M22 2 2 22l20 20" />
                </svg>
              </Arrow>
              <SlideCount aria-live="polite" aria-atomic="true">{firstCreature + 1} / {creatures.length}</SlideCount>
              <Arrow
                type="button"
                onClick={() => move(1)}
                aria-label="Next creatures"
              >
                <svg viewBox="0 0 24 44" aria-hidden="true">
                  <path d="m2 2 20 20L2 42" />
                </svg>
              </Arrow>
            </CarouselControls>
          </Gallery>
        ) : (
          <Showcase aria-label="Featured woodland creatures">
            {featured.map(creature => (
              <li key={creature.id}>
                <Card>
                  <ImageButton
                    type="button"
                    aria-label={photoLabel(creature)}
                    aria-haspopup="dialog"
                    onClick={event => openCreature(creature, event.currentTarget)}
                  >
                    <ShowcaseImage
                      src={creature.thumbnail ?? creature.image}
                      alt={creature.alt}
                      $position={creature.showcaseCrop?.position ?? creature.position}
                      $fit={creature.showcaseCrop ? "cover" : creature.fit ?? "cover"}
                      $ratio={creature.showcaseCrop?.ratio}
                      loading="lazy"
                      draggable={false}
                    />
                  </ImageButton>
                  {creature.name && <Name>{creature.name}</Name>}
                </Card>
              </li>
            ))}
          </Showcase>
        )}
        <GalleryActions $below>
          <CollectionToggle
            ref={collectionToggle}
            type="button"
            aria-expanded={showCollection}
            aria-controls="woodland-collection"
            onClick={() => setShowCollection(open => !open)}
          >
            {showCollection ? "Hide full collection" : `View all ${creatures.length} creatures`}
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              {showCollection ? (
                <path d="M4 10l4-4 4 4" />
              ) : (
                <path d="M2.5 2.5h3v3h-3zM10.5 2.5h3v3h-3zM2.5 10.5h3v3h-3zM10.5 10.5h3v3h-3z" />
              )}
            </svg>
          </CollectionToggle>
        </GalleryActions>
        <CollectionGrid id="woodland-collection" aria-label="Full woodland creature collection" hidden={!showCollection}>
          {showCollection && creatures.map((creature) => (
            <li key={creature.id}>
              <figure>
                <ImageButton
                  type="button"
                  aria-label={photoLabel(creature)}
                  aria-haspopup="dialog"
                  onClick={(event) => openCreature(creature, event.currentTarget)}
                >
                  <CollectionImage
                    src={creature.thumbnail ?? creature.image}
                    alt={creature.alt}
                    $position={creature.position}
                    $mobilePosition={creature.portraitPosition}
                    $fit={creature.fit ?? "cover"}
                    loading="lazy"
                    draggable={false}
                  />
                </ImageButton>
                {creature.name && <Name>{creature.name}</Name>}
              </figure>
            </li>
          ))}
        </CollectionGrid>
      </Container>
      {selected && (
        <ImageViewer
          creature={selected}
          onClose={() => {
            setSelected(null);
            const button = opener.current;
            if (button?.isConnected && button.tabIndex >= 0 && button.getClientRects().length) {
              button.focus({ preventScroll: true });
            } else {
              collectionToggle.current?.focus({ preventScroll: true });
            }
          }}
        />
      )}
    </CreaturesSection>
  );
}
