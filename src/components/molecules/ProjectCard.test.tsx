import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

jest.mock('next-intl', () => ({
  useTranslations: () => {
    const t = (key: string) => key;
    t.raw = (key: string) => [`${key}.0`, `${key}.1`];
    return t;
  },
}));

jest.mock('@/lib/analytics', () => ({
  trackEvent: jest.fn(),
}));

import { ProjectCard } from './ProjectCard';
import { trackEvent } from '@/lib/analytics';
import type { Project } from '@/lib/data/projects';

describe('ProjectCard', () => {
  const project: Project = {
    slug: 'nodoCrm',
    url: 'https://crm.nodo.co.nz',
    featured: true,
    platforms: ['web', 'ios', 'android'],
    stack: ['Next.js 16', 'Prisma'],
    previewHeadline: 'Quote it. Win it.',
  };

  const setup = (props: Partial<React.ComponentProps<typeof ProjectCard>> = {}) =>
    render(<ProjectCard project={project} {...props} />);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the project title as a heading', () => {
    setup();

    expect(
      screen.getByRole('heading', { name: 'items.nodoCrm.title' })
    ).toBeInTheDocument();
  });

  it('should render every highlight entry', () => {
    setup();

    expect(screen.getByText('items.nodoCrm.highlights.0')).toBeInTheDocument();
    expect(screen.getByText('items.nodoCrm.highlights.1')).toBeInTheDocument();
  });

  it('should render a tag for each stack entry', () => {
    setup();

    expect(screen.getByText('Next.js 16')).toBeInTheDocument();
    expect(screen.getByText('Prisma')).toBeInTheDocument();
  });

  it('should render the featured badge only for featured projects', () => {
    const { rerender } = setup();

    expect(screen.getByText('featured')).toBeInTheDocument();

    rerender(<ProjectCard project={{ ...project, featured: false }} />);

    expect(screen.queryByText('featured')).not.toBeInTheDocument();
  });

  it('should link to the project url in a new tab', () => {
    setup();

    const link = screen.getByRole('link', { name: /items\.nodoCrm\.cta/ });
    expect(link).toHaveAttribute('href', 'https://crm.nodo.co.nz');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should track a click on the project link', async () => {
    const user = userEvent.setup();
    setup();

    await user.click(screen.getByRole('link', { name: /items\.nodoCrm\.cta/ }));

    expect(trackEvent).toHaveBeenCalledWith('project_link_click', {
      slug: 'nodoCrm',
      target: 'site',
    });
  });

  it('should render the phone preview when the project ships a native app', () => {
    setup();

    expect(screen.getByTestId('project-preview-phone')).toBeInTheDocument();
  });

  it('should not render the phone preview for web-only projects', () => {
    setup({ project: { ...project, platforms: ['web'] } });

    expect(screen.queryByTestId('project-preview-phone')).not.toBeInTheDocument();
  });

  it('should show the url hostname inside the preview frame', () => {
    setup();

    expect(screen.getByText('crm.nodo.co.nz')).toBeInTheDocument();
  });

  it('should render store links and track their clicks when provided', async () => {
    const user = userEvent.setup();
    setup({
      project: {
        ...project,
        storeLinks: { ios: 'https://apps.apple.com/app/id1', android: 'https://play.google.com/x' },
      },
    });

    const iosLink = screen.getByRole('link', { name: 'platforms.ios' });
    expect(iosLink).toHaveAttribute('href', 'https://apps.apple.com/app/id1');
    expect(screen.getByRole('link', { name: 'platforms.android' })).toBeInTheDocument();

    await user.click(iosLink);

    expect(trackEvent).toHaveBeenCalledWith('project_link_click', {
      slug: 'nodoCrm',
      target: 'ios',
    });
  });

  it('should not render store links when none are provided', () => {
    setup();

    expect(screen.queryByRole('link', { name: 'platforms.ios' })).not.toBeInTheDocument();
  });

  it('should render the app screenshot inside the phone frame when phoneImage is set', () => {
    setup({ project: { ...project, phoneImage: '/images/projects/app.jpg' } });

    const phone = screen.getByTestId('project-preview-phone');
    expect(phone.querySelector('img')).toBeInTheDocument();
    expect(screen.queryByText('07:42')).not.toBeInTheDocument();
  });

  it('should draw the placeholder phone screen when there is no phoneImage', () => {
    setup();

    expect(screen.getByText('07:42')).toBeInTheDocument();
  });

  it('should render a screenshot instead of the drawn preview when an image is set', () => {
    const { container } = setup({ project: { ...project, image: '/images/projects/crm.png' } });

    expect(container.querySelector('img')).toBeInTheDocument();
    expect(screen.queryByText('Quote it. Win it.')).not.toBeInTheDocument();
  });
});
