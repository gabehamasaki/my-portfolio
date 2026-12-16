import { Carousel } from 'hamasakis-ui/carousel';

interface ProjectImageCarouselProps {
  images: string[];
  title: string;
}

export function ProjectImageCarousel({ images, title }: ProjectImageCarouselProps) {
  const slides = images.map((src, index) => (
    <img
      key={src}
      src={src}
      alt={`${title} — screenshot ${index + 1}`}
      className="h-56 w-full object-cover object-top"
      loading="lazy"
    />
  ));

  if (slides.length === 1) {
    return <div className="border-2 border-line">{slides[0]}</div>;
  }

  return <Carousel>{slides}</Carousel>;
}
