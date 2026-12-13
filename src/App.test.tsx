import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './App';

vi.mock('./components/SoftwareThreeScene', () => ({
  default: () => <div data-testid="three-scene-mock" />,
}));

function renderAtRoute(route: string) {
  return render(
    <MemoryRouter
      initialEntries={[route]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('AppRoutes', () => {
  it('renders the split-screen SiteSelectorPage at /', async () => {
    renderAtRoute('/');
    expect(await screen.findByTestId('three-scene-mock')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Nathan Who?' })).toHaveAttribute(
      'href',
      '/photo/about',
    );
    expect(
      screen.getByRole('link', { name: /go to photography portfolio/i, hidden: true }),
    ).toHaveAttribute('href', '/photo');
    expect(
      screen.getByRole('link', { name: /go to software portfolio/i, hidden: true }),
    ).toHaveAttribute('href', '/dev');
  });

  it('renders the software home page at /dev', async () => {
    renderAtRoute('/dev');
    expect(await screen.findByTestId('three-scene-mock')).toBeInTheDocument();
    expect(
      screen.getByText(/Software Engineer · Computer Science & AI @ McGill/i),
    ).toBeInTheDocument();
  });

  it('renders software experience at /dev/work and redirects /dev/experience', () => {
    renderAtRoute('/dev/experience');
    expect(screen.getByRole('heading', { name: /experience/i })).toBeInTheDocument();
    expect(screen.getAllByText(/PointClickCare/i).length).toBeGreaterThan(0);
  });

  it('redirects legacy root software URLs (/about -> /dev/about)', () => {
    renderAtRoute('/about');
    expect(screen.getByRole('heading', { name: /^about$/i })).toBeInTheDocument();
    expect(
      screen.getByText(/McGill University — B\.Sc\. Computer Science & AI/i),
    ).toBeInTheDocument();
  });

  it('renders photography portfolio categories at /photo/work', () => {
    renderAtRoute('/photo/work');
    expect(screen.getByRole('link', { name: 'People' })).toHaveAttribute(
      'href',
      '/photo/work/people',
    );
    expect(screen.getByRole('link', { name: 'Motorsport' })).toHaveAttribute(
      'href',
      '/photo/work/motorsport',
    );
    expect(screen.getByRole('link', { name: 'Documentary' })).toHaveAttribute(
      'href',
      '/photo/work/documentary',
    );
    expect(screen.getByRole('link', { name: 'Landscape' })).toHaveAttribute(
      'href',
      '/photo/work/landscape',
    );
    expect(screen.getByRole('link', { name: 'Commissioned' })).toHaveAttribute(
      'href',
      '/photo/work/commissioned',
    );
    expect(screen.queryByRole('link', { name: 'Collections' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Polaroids' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Series' })).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'darkroom-b005-0009' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/People/Location/darkroom-b005-0009.jpg',
    );
  });

  it('renders people and people/location galleries with new location portraits', () => {
    const { unmount } = renderAtRoute('/photo/work/people');
    expect(screen.getByRole('img', { name: 'boston-mini-cooper' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/People/Location/boston-mini-cooper.jpg',
    );
    expect(screen.getByRole('img', { name: 'darkroom-b005-0009' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/People/Location/darkroom-b005-0009.jpg',
    );
    unmount();

    renderAtRoute('/photo/work/people/location');
    expect(screen.getByText('Location')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'boston-mini-cooper' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/People/Location/boston-mini-cooper.jpg',
    );
    expect(screen.getByRole('img', { name: 'darkroom-b005-0009' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/People/Location/darkroom-b005-0009.jpg',
    );
  });

  it('renders standalone Work category galleries (motorsport, documentary, landscape)', () => {
    const { unmount } = renderAtRoute('/photo/work/motorsport');
    expect(screen.getByText('Motorsport')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '_JJM0711-1' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/Motorsport/_JJM0711-1.jpg',
    );
    unmount();

    const { unmount: unmountDoc } = renderAtRoute('/photo/work/documentary');
    expect(screen.getByText('Documentary')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Vending Machines in Japan/i }),
    ).toHaveAttribute('href', '/photo/work/documentary/vending-machines-in-japan');
    expect(
      screen.getByRole('img', { name: /Vending Machines in Japan cover/i }),
    ).toHaveAttribute(
      'src',
      '/photos/optimized/Work/Documentary/vending-machines-in-japan/FUJI8419.jpg',
    );
    expect(screen.getByRole('img', { name: 'DSCN2204' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/Documentary/DSCN2204.jpg',
    );
    unmountDoc();

    const { unmount: unmountDocProject } = renderAtRoute(
      '/photo/work/documentary/vending-machines-in-japan',
    );
    expect(screen.getByText('Vending Machines in Japan')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'FUJI8419' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/Documentary/vending-machines-in-japan/FUJI8419.jpg',
    );
    unmountDocProject();

    renderAtRoute('/photo/work/landscape');
    expect(screen.getByText('Landscape')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '000278400009-1' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/Landscape/000278400009-1.jpg',
    );
  });

  it('renders commissioned project cards and detail gallery', () => {
    const { unmount } = renderAtRoute('/photo/work/commissioned');
    expect(
      screen.getByRole('link', { name: /"Perform" McGill CSUS September Merch Drop/i }),
    ).toHaveAttribute('href', '/photo/work/commissioned/perform-mcgill-csus-september-merch-drop');
    expect(
      screen.getByRole('img', { name: /"Perform" McGill CSUS September Merch Drop cover/i }),
    ).toHaveAttribute(
      'src',
      '/photos/optimized/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3565.jpg',
    );
    expect(screen.queryByRole('link', { name: /SAMPLE TEST/i })).not.toBeInTheDocument();
    unmount();

    renderAtRoute('/photo/work/commissioned/perform-mcgill-csus-september-merch-drop');
    expect(screen.getByText('"Perform" McGill CSUS September Merch Drop')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'FUJI3565' })).toHaveAttribute(
      'src',
      '/photos/optimized/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3565.jpg',
    );
  });

  it('redirects legacy photography routes and /photography/* prefix to /photo/*', () => {
    const { unmount } = renderAtRoute('/photo/work/portraits/studio');
    expect(screen.getByText('Studio')).toBeInTheDocument();
    unmount();

    const { unmount: unmountStreet } = renderAtRoute('/photo/work/series/street');
    expect(screen.getByText('Documentary')).toBeInTheDocument();
    unmountStreet();

    const { unmount: unmountCollections } = renderAtRoute('/photo/work/collections');
    expect(screen.getByRole('link', { name: 'People' })).toBeInTheDocument();
    unmountCollections();

    renderAtRoute('/photography/work/people/location');
    expect(screen.getByText('Location')).toBeInTheDocument();
  });

  it('returns to returnTo route when Escape is pressed on the full-screen photo viewer', () => {
    renderAtRoute(
      '/photo/image?src=%2Fphotos%2FWork%2FDocumentary%2FAA023.jpg&title=AA023&returnTo=%2Fphoto%2Fwork',
    );
    expect(screen.getByRole('img', { name: 'AA023' })).toHaveAttribute(
      'src',
      '/photos/optimized/viewer/Work/Documentary/AA023.jpg',
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.getByRole('link', { name: 'People' })).toBeInTheDocument();
  });

  describe('production feature flags', () => {
    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it('redirects / and /dev/* to /photo in prod when VITE_SWE_UNDER_CONSTRUCTION=true', () => {
      vi.stubEnv('PROD', true);
      vi.stubEnv('VITE_SWE_UNDER_CONSTRUCTION', 'true');

      const { unmount } = renderAtRoute('/');
      expect(screen.getByRole('img', { name: 'Photography portfolio' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Nathan Hu' })).toHaveAttribute('href', '/photo');
      expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/photo');
      unmount();

      renderAtRoute('/dev/projects');
      expect(screen.getByRole('img', { name: 'Photography portfolio' })).toBeInTheDocument();
    });

    it('redirects / and /photo/* to /dev in prod when VITE_PHOTO_UNDER_CONSTRUCTION=true', async () => {
      vi.stubEnv('PROD', true);
      vi.stubEnv('VITE_PHOTO_UNDER_CONSTRUCTION', 'true');

      renderAtRoute('/photo/work');
      expect(await screen.findByTestId('three-scene-mock')).toBeInTheDocument();
      expect(
        screen.getByText(/Software Engineer · Computer Science & AI @ McGill/i),
      ).toBeInTheDocument();
    });

    it('shows UnderConstructionPage and redirects section routes to / when VITE_SITE_UNDER_CONSTRUCTION=true in prod', () => {
      vi.stubEnv('PROD', true);
      vi.stubEnv('VITE_SITE_UNDER_CONSTRUCTION', 'true');

      renderAtRoute('/dev');
      expect(screen.getByText('Under Construction')).toBeInTheDocument();
      expect(
        screen.getByRole('img', { name: 'Site under construction background' }),
      ).toHaveAttribute('src', '/photos/optimized/viewer/selector-background.jpg');
    });
  });
});
