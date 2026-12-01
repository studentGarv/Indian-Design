import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stack, Cluster, Grid, GridItem, Container } from './index';

describe('Layout Primitives', () => {
  describe('Stack', () => {
    it('renders vertical flex container with token-mapped gap', () => {
      render(
        <Stack gap="6" align="center" justify="between" data-testid="stack">
          <div>Item 1</div>
          <div>Item 2</div>
        </Stack>
      );
      const el = screen.getByTestId('stack');
      expect(el).toHaveClass('flex', 'flex-col', 'gap-6', 'items-center', 'justify-between');
    });

    it('supports semantic HTML elements via as prop', () => {
      render(
        <Stack as="section" aria-label="Section stack">
          <div>Child</div>
        </Stack>
      );
      const el = screen.getByRole('region', { name: 'Section stack' });
      expect(el.tagName).toBe('SECTION');
    });
  });

  describe('Cluster', () => {
    it('renders horizontal wrapping flex container', () => {
      render(
        <Cluster gap="3" align="center" justify="end" data-testid="cluster">
          <span>Tag 1</span>
          <span>Tag 2</span>
        </Cluster>
      );
      const el = screen.getByTestId('cluster');
      expect(el).toHaveClass('flex', 'flex-wrap', 'gap-3', 'items-center', 'justify-end');
    });
  });

  describe('Grid and GridItem', () => {
    it('renders responsive 4/8/12-column grid classes', () => {
      render(
        <Grid cols={4} colsMd={8} colsLg={12} gap="4" data-testid="grid">
          <GridItem colSpan={4} colSpanMd={4} colSpanLg={6} data-testid="item">
            Content
          </GridItem>
        </Grid>
      );
      const grid = screen.getByTestId('grid');
      expect(grid).toHaveClass('grid', 'grid-cols-4', 'md:grid-cols-8', 'lg:grid-cols-12', 'gap-4');
      const item = screen.getByTestId('item');
      expect(item).toHaveClass('col-span-4', 'md:col-span-4', 'lg:col-span-6');
    });
  });

  describe('Container', () => {
    it.each([
      ['sm', 'max-w-full'],
      ['md', 'max-w-container-md'],
      ['lg', 'max-w-container-lg'],
      ['xl', 'max-w-container-xl'],
      ['reading', 'max-w-reading'],
    ] as const)(
      'applies %s token max-width class %s and logical padding',
      (size, expectedClass) => {
        render(
          <Container size={size} data-testid={`container-${size}`}>
            Body
          </Container>
        );
        const el = screen.getByTestId(`container-${size}`);
        expect(el).toHaveClass('w-full', 'mx-auto', expectedClass, 'ps-4', 'pe-4');
      }
    );
  });
});
