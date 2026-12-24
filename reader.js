// Keep the full article available for printing and without JavaScript.
(() => {
  const main = document.querySelector('main')
  const find = (selector, parent = main) => parent.querySelector(selector)
  const list = (selector, parent) => Array.from(parent.querySelectorAll(selector))
  const byId = id => document.getElementById(id)
  const element = (tag, cls, text = '') => {
    const node = document.createElement(tag)
    node.className = cls
    node.textContent = text
    return node
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const target = () => byId(location.hash.slice(1))
  const chapters = [
    ['.stray-body', [
      ['research','Research'], ['design-concept','Concept'], ['wireframes','Wireframes'],
      ['game-design','Game'], ['interfaces','App'], ['scenarios','Scenarios'], ['field-test','Field test']
    ]],
    ['.cc-study .editorial', [
      ['project-background','System'], ['employment','Employment'], ['collective-assets','Assets'],
      ['temporary-buildings','Buildings'], ['business-services','Business'],
      ['assistance-services','Assistance'], ['development-process','Process']
    ]],
    ['.takeout', [
      ['question','Framework'], ['city','City'], ['sites','Sites'], ['voices','People'],
      ['model','Model'], ['mechanism','Mechanism'], ['planning','Planning']
    ]],
    ['.hubei', [
      ['indicators','Indicators'], ['data-and-methods','Classification'], ['county-comparison','Zoning'],
      ['public-services','Services'], ['service-models','Models'], ['planning-decisions','Planning']
    ]],
    ['.shell:has(> .nv-chapter)', [
      ['research-framework','Framework'], ['industry-chain-identification','Classifier'],
      ['regional-patterns','Region'], ['ningbo-diagnosis','Ningbo'], ['geospatial-platform','Platform'],
      ['supply-chain-analysis','Analysis'], ['classification-workbench','Workbench']
    ]]
  ]

  function paginate(parent, entries) {
    const first = byId(entries[0][0])
    const pages = entries.map(() => [])
    let index = -1
    for (const part of parent.children) {
      const start = entries.findIndex(([id]) => part.id === id)
      if (start >= 0) index = start
      if (index >= 0 && !part.matches('script, style, dialog, .sg-dialog, .archive-return')) pages[index].push(part)
    }
    const original = find(':scope > nav, :scope > .urban-index', parent)
    const nav = element('nav','chapter-list')
    nav.setAttribute('aria-label','Project chapters')
    const footer = element('div','chapter-foot')
    const link = (i, label) => {
      const a = element('a','chapter-link',label)
      a.href = '#' + entries[i][0]
      return a
    }
    const items = entries.map(([,label],i) => {
      const a = link(i,label)
      nav.append(a)
      return a
    })
    const all = element('button','chapter-all','Show all')
    all.type = 'button'
    nav.append(all)
    first.before(nav)
    pages[pages.length - 1].at(-1).after(footer)
    if (original) original.remove()
    let current = 0
    let expanded = false
    function display(index) {
      current = index
      pages.forEach((group,i) => {
        const visible = expanded || i === index
        for (const section of group) section.toggleAttribute('data-offpage', !visible)
        if (!expanded && visible) items[i].setAttribute('aria-current','step')
        else items[i].removeAttribute('aria-current')
      })
      all.textContent = expanded ? 'One chapter' : 'Show all'
      all.setAttribute('aria-pressed', String(expanded))
      footer.replaceChildren()
      if (!expanded) {
        if (index > 0) footer.append(link(index-1, 'Previous · ' + entries[index-1][1]))
        if (index+1 < entries.length) {
          const next = link(index+1, 'Next · ' + entries[index+1][1])
          next.rel = 'next'
          footer.append(next)
        }
      }
    }
    function jump(index) {
      display(index)
      nav.scrollIntoView({block:'start',behavior:'instant'})
    }
    all.addEventListener('click', () => { expanded = !expanded; jump(current) })
    for (const box of [nav,footer]) box.addEventListener('click', e => {
      const a = e.target.closest('a')
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      expanded = false
      const index = entries.findIndex(([id]) => a.hash === '#' + id)
      if (location.hash !== a.hash) history.pushState(null,'',a.hash)
      jump(index)
      items[index].focus({preventScroll:true})
    })
    function sync(initial) {
      const el = target()
      const i = pages.findIndex(group => group.some(section => section.contains(el)))
      if (i < 0) {
        if (initial || !location.hash) display(0)
        return
      }
      display(i)
      if (!initial || location.hash) requestAnimationFrame(() => el.scrollIntoView({behavior:'instant'}))
    }
    sync(true)
    window.addEventListener('hashchange', () => sync(false))
  }
  for (const [selector,entries] of chapters) {
    const parent = find(selector)
    if (parent) paginate(parent,entries)
  }

  // Step through the original, zoomable figures without resampling the images.
  function sequence(group, selector, names, autoplay = true) {
    if (!group) return
    const frames = list(selector, group)
    if (frames.length < 2 || frames.length !== names.length) return
    const bar = element('div','sequence-bar')
    bar.setAttribute('role','group')
    bar.setAttribute('aria-label','Figure sequence')
    const track = element('div','sequence-track')
    const keys = frames.map((frame,i) => {
      const key = element('button','sequence-key',names[i])
      key.type = 'button'
      key.addEventListener('click', () => { stop(); show(i) })
      track.append(key)
      return key
    })
    const toggle = element('button','sequence-toggle')
    toggle.type = 'button'
    bar.append(track,toggle)
    group.before(bar)
    group.classList.add('sequence')
    if (autoplay) group.classList.add('auto-frames')
    let step = 0
    let playing = autoplay && !reduce.matches
    let onscreen = false
    let timer
    function show(i) {
      step = i
      frames.forEach((frame,n) => {
        frame.toggleAttribute('data-offframe',n !== i)
        keys[n].setAttribute('aria-pressed',String(n === i))
      })
    }
    function schedule() {
      clearInterval(timer)
      toggle.textContent = playing ? 'Pause' : 'Play'
      toggle.setAttribute('aria-label',toggle.textContent + ' image sequence')
      if (playing && onscreen && !document.hidden) {
        timer = setInterval(() => {
          if (!document.querySelector('dialog[open],.pswp--open') && !group.contains(document.activeElement)) show((step+1)%frames.length)
        },5200)
      }
    }
    function stop() { playing = false; schedule() }
    toggle.addEventListener('click', () => {playing = !playing; schedule()})
    group.addEventListener('pointerdown',stop)
    group.addEventListener('focusin',stop)
    reduce.addEventListener('change',stop)
    document.addEventListener('visibilitychange',schedule)
    new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting && entry.intersectionRatio >= 0.25
      schedule()
    }, {threshold:0.25}).observe(group)
    function reveal() {
      const el = target()
      const i = frames.findIndex(f => f.contains(el))
      if (i >= 0) {stop(); show(i); requestAnimationFrame(() => bar.scrollIntoView({behavior:'instant'}))}
    }
    show(0)
    schedule()
    reveal()
    window.addEventListener('hashchange',reveal)
  }
  sequence(find('.bt-stages'), ':scope > section', ['Calibrate','Track','Project'])
  sequence(find('.tool-frames'), ':scope > .tool-frame', ['Bending','Airways','Printing'], false)
  sequence(find('.fieldwork'), ':scope > .field-group', ['Locations','Traffic','Catchments','Facilities','Sanitation'],false)
  sequence(find('.sg-journey'), ':scope > section', ['Sighting','Card & map','Alliance','Rewards'])
  sequence(find('.nv-admin .nv-records'), ':scope > figure', ['One firm','Batch upload'])
  for (const grid of list('.model-set .model-grid',main)) {
    sequence(grid,':scope > div',['Provision','Progress','Completion'],false)
  }
  sequence(find('#employment-workflow .emp-pairs'), ':scope > article', ['Profiles','Directory','Subsidies'])
  sequence(find('#business-services .emp-pairs'), ':scope > article', ['Records','Visits','Follow-up'])
  sequence(find('#assistance-services .emp-pairs'), ':scope > article', ['Eligibility','Households','Payments'])
})()
