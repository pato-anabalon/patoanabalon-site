import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('next-intl', () => ({
  useTranslations: () => {
    const t = (key: string) => key;
    t.raw = () => [];
    return t;
  },
}));

jest.mock('@/lib/animations/gsap', () => ({
  gsap: {
    fromTo: jest.fn(),
    context: jest.fn((cb: () => void) => {
      cb();
      return { revert: jest.fn() };
    }),
  },
}));

jest.mock('@/lib/analytics', () => ({
  trackEvent: jest.fn(),
}));

import { ProjectsSection } from './ProjectsSection';
import { projects } from '@/lib/data/projects';

describe('ProjectsSection', () => {
  const setup = () => render(<ProjectsSection />);

  it('should render the section with the projects anchor id', () => {
    setup();

    expect(screen.getByTestId('projects-section')).toHaveAttribute('id', 'projects');
  });

  it('should render the section heading', () => {
    setup();

    expect(screen.getByRole('heading', { level: 2, name: 'heading' })).toBeInTheDocument();
  });

  it('should render one card per project', () => {
    setup();

    projects.forEach((project) => {
      expect(
        screen.getByTestId(`molecule-project-card-${project.slug}`)
      ).toBeInTheDocument();
    });
  });

  it('should list the featured project first', () => {
    setup();

    const cards = screen.getAllByRole('article');
    expect(cards[0]).toHaveAttribute('data-testid', 'molecule-project-card-nodoCrm');
  });
});
