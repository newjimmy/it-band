// Keep existing bookmarked section links useful after the content moves to dedicated pages.
    const previousSections = new Map([
      ['#services', '/services/'], ['#recovery', '/advisory/'], ['#advisory', '/advisory/'],
      ['#work', '/work/'], ['#approach', '/approach/'], ['#contact', '/contact/'],
    ]);
    const destination = previousSections.get(window.location.hash);
    if (destination) window.location.replace(destination);
