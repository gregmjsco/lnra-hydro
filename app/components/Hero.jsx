import {gsap} from 'gsap';
import {useGSAP} from '@gsap/react';
import {SplitText} from 'gsap/all';

export default function Hero() {
  useGSAP(() => {
    const tl = gsap.timeline();

    let split = SplitText.create('.hero-title', {
      type: 'chars',
    });

    tl.from(split.chars, {
      y: 50,
      autoAlpha: 0,
      stagger: 0.15,
      duration: 1.2,
      ease: 'power3.out',
    }).from(
      '.fade-header',
      {
        autoAlpha: 0,
        y: -10,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.4',
    );
  }, []);

  return (
    <div className="hero-wrapper">
      <div className="hero-content">
        <h1 className="hero-title">LUNARIA</h1>
      </div>
    </div>
  );
}
