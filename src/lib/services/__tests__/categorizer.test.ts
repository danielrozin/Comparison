import { describe, it, expect } from 'vitest'

import { classifyComparison } from '../categorizer'

describe('Categorizer (classifyComparison)', () => {
  it('classifies soccer players correctly', () => {
    const result = classifyComparison('Messi', 'Ronaldo')
    expect(result.category).toBe('sports')
    expect(result.subcategory).toContain('Soccer')
    expect(result.tags).toContain('soccer')
  })

  it('classifies basketball players correctly', () => {
    const result = classifyComparison('LeBron', 'Jordan')
    expect(result.category).toBe('sports')
    expect(result.tags).toContain('basketball')
  })

  it('classifies smartphones correctly', () => {
    const result = classifyComparison('iPhone 15', 'Samsung Galaxy S24')
    expect(result.category).toBe('technology')
    expect(result.tags).toContain('phones')
  })

  it('classifies AI tools correctly', () => {
    const result = classifyComparison('ChatGPT', 'Claude')
    expect(result.category).toBe('technology')
    expect(result.tags).toContain('ai')
  })

  it('returns a fallback for unknown entities', () => {
    const result = classifyComparison('FakeThingXYZ', 'AnotherFakeABC')
    expect(result.category).toBeDefined()
    expect(typeof result.category).toBe('string')
    expect(result.subcategory).toBeDefined()
    expect(Array.isArray(result.tags)).toBe(true)
  })

  it('classification result always has the correct shape', () => {
    const result = classifyComparison('anything', 'else')
    expect(result).toHaveProperty('category')
    expect(result).toHaveProperty('subcategory')
    expect(result).toHaveProperty('tags')
  })

  it('classifies programming languages', () => {
    const result = classifyComparison('Python', 'JavaScript')
    expect(result.category).toBe('technology')
    expect(result.tags).toContain('programming')
  })

  it('classifies data removal and identity theft protection services', () => {
    for (const [a, b] of [
      ['DeleteMe', 'Incogni'],
      ['Aura', 'LifeLock'],
      ['Aura', 'Incogni'],
    ]) {
      const result = classifyComparison(a, b)
      expect(result.category, `${a} vs ${b}`).toBe('technology')
      expect(result.subcategory, `${a} vs ${b}`).toBe('Privacy & Identity Protection')
      expect(result.tags).toContain('identity protection')
    }
  })

  it('does not treat words that contain "aura" as Aura', () => {
    const result = classifyComparison('Restaurant POS', 'Laura Mercier')
    expect(result.subcategory).not.toBe('Privacy & Identity Protection')
  })

  it('classifies online course platforms', () => {
    for (const [a, b] of [
      ['Teachable', 'Thinkific'],
      ['Kajabi', 'Teachable'],
      ['Kajabi', 'Thinkific'],
    ]) {
      const result = classifyComparison(a, b)
      expect(result.category, `${a} vs ${b}`).toBe('technology')
      expect(result.subcategory, `${a} vs ${b}`).toBe('Course Platforms')
    }
  })

  it('classifies newsletter platforms', () => {
    for (const [a, b] of [
      ['beehiiv', 'Substack'],
      ['Ghost', 'Substack'],
    ]) {
      const result = classifyComparison(a, b)
      expect(result.category, `${a} vs ${b}`).toBe('technology')
      expect(result.subcategory, `${a} vs ${b}`).toBe('Newsletter Platforms')
    }
  })

  it('classifies LLC formation services', () => {
    for (const [a, b] of [
      ['LegalZoom', 'ZenBusiness'],
      ['Northwest Registered Agent', 'ZenBusiness'],
      ['Bizee', 'ZenBusiness'],
    ]) {
      const result = classifyComparison(a, b)
      expect(result.category, `${a} vs ${b}`).toBe('technology')
      expect(result.subcategory, `${a} vs ${b}`).toBe('LLC & Business Formation')
    }
  })

  it('classifies budgeting apps as finance, not AI', () => {
    for (const [a, b] of [
      ['YNAB', 'Monarch Money'],
      ['Monarch Money', 'Rocket Money'],
      ['Monarch Money', 'Copilot Money'],
    ]) {
      const result = classifyComparison(a, b)
      expect(result.category, `${a} vs ${b}`).toBe('finance')
      expect(result.subcategory, `${a} vs ${b}`).toBe('Budgeting Apps')
    }
    expect(classifyComparison('GitHub Copilot', 'Cursor').subcategory).toBe('AI & ML')
  })

  it('classifies language learning apps, not programming languages', () => {
    for (const [a, b] of [
      ['Duolingo', 'Babbel'],
      ['Babbel', 'Rosetta Stone'],
      ['Duolingo', 'Rosetta Stone'],
    ]) {
      const result = classifyComparison(a, b)
      expect(result.subcategory, `${a} vs ${b}`).toBe('Language Learning Apps')
    }
    expect(classifyComparison('Go', 'Rust').subcategory).toBe('Programming Languages')
  })

  it('classifies web hosts and registrars, not cloud platforms or languages', () => {
    for (const [a, b] of [
      ['Bluehost', 'Hostinger'],
      ['Cloudflare', 'Hostinger'],
      ['Cloudways', 'Hostinger'],
    ]) {
      expect(classifyComparison(a, b).subcategory, `${a} vs ${b}`).toBe('Hosting & Domains')
    }
    expect(classifyComparison('AWS', 'Cloudflare').subcategory).toBe('Cloud & DevOps')
  })

  it('classifies gaming consoles', () => {
    const result = classifyComparison('PS5', 'Xbox')
    expect(result.category).toBe('technology')
    expect(result.tags).toContain('gaming')
  })
})
