import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { Select } from '@jtclarkjr/component-library-vue'
import type { ConcreteComponent } from 'vue'
import SearchFilters from '../search/SearchFilters.vue'
import { MediaSeason, MediaSort } from '@/utils/types/anilist'

// Vue Test Utils cannot currently instantiate the package's generic Select SFC type.
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
const ConcreteSelect = Select as unknown as ConcreteComponent

const createProps = (searchQuery: string) => ({
  searchQuery,
  selectedSort: MediaSort.POPULARITY_DESC,
  selectedSeason: MediaSeason.SUMMER
})

describe('SearchFilters', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows Winter 2027 and the surrounding season years in December 2026', () => {
    vi.setSystemTime(new Date(2026, 11, 11, 12))
    const wrapper = mount(SearchFilters, {
      props: { ...createProps(''), selectedSeason: MediaSeason.WINTER }
    })
    const [, seasonSelect] = wrapper.findAllComponents(ConcreteSelect)

    expect(seasonSelect?.get('[role="combobox"]').text()).toContain('Winter 2027')
    expect(seasonSelect?.props()).toMatchObject({
      options: [
        { value: MediaSeason.SPRING, label: 'Spring 2027' },
        { value: MediaSeason.SUMMER, label: 'Summer 2026' },
        { value: MediaSeason.FALL, label: 'Fall 2026' },
        { value: MediaSeason.WINTER, label: 'Winter 2027' }
      ]
    })
  })

  it('shows the clear button only when the search input is filled', async () => {
    const wrapper = mount(SearchFilters, { props: createProps('') })

    expect(wrapper.find('button[aria-label="Clear search"]').exists()).toBe(false)

    await wrapper.setProps({ searchQuery: 'Cowboy Bebop' })

    expect(wrapper.get('button[aria-label="Clear search"]')).toBeTruthy()
  })

  it('clears the search and signals a filter change', async () => {
    const wrapper = mount(SearchFilters, { props: createProps('Cowboy Bebop') })

    await wrapper.get('button[aria-label="Clear search"]').trigger('click')

    expect(wrapper.emitted('update:searchQuery')).toEqual([['']])
    expect(wrapper.emitted('filterChange')).toEqual([[]])
  })

  it('updates a package-backed select and signals a filter change once', async () => {
    const wrapper = mount(SearchFilters, { props: createProps('') })
    const [sortSelect] = wrapper.findAllComponents(ConcreteSelect)

    sortSelect?.vm.$emit('update:modelValue', MediaSort.SCORE_DESC)
    await nextTick()

    expect(wrapper.emitted('update:selectedSort')).toEqual([[MediaSort.SCORE_DESC]])
    expect(wrapper.emitted('filterChange')).toEqual([[]])
  })
})
