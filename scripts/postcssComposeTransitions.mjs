const composeTransitions = {
  postcssPlugin: 'bisky-compose-transitions',
  Once(root) {
    const transitionsByContainer = new WeakMap()

    root.walkDecls(
      /^(?:all$|(?:-webkit-)?transition(?:-|$))/i,
      (declaration) => {
        const rule = declaration.parent
        if (rule.type !== 'rule') return

        const marker = declaration.prev()
        const currentTransitions = transitionsByContainer.get(rule.parent)

        if (
          declaration.prop !== 'transition' ||
          marker?.type !== 'comment' ||
          marker.text !== '! bisky-transition-add'
        ) {
          currentTransitions?.delete(rule.selector)
          return
        }

        marker.remove()
        const transitions = currentTransitions ?? new Map()
        const previous = transitions.get(rule.selector)
        if (previous) {
          declaration.value = `${previous.value}, ${declaration.value}`
          previous.remove()
        }

        transitions.set(rule.selector, declaration)
        transitionsByContainer.set(rule.parent, transitions)
      },
    )
  },
}

export default composeTransitions
