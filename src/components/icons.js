import {
  Atom, Braces, CodeXml, Compass, FormInput, Globe, Layers3, Rocket, Route,
  Sparkles, Workflow, Zap, Component, Package, ListOrdered, GitCompare,
  Boxes, ArrowRightLeft, LayoutTemplate, Database, Timer, Focus, Brush,
  ListFilter, Moon, Plug, CopyPlus, TextCursorInput, ClipboardCheck, Cable, Bell,
} from 'lucide-react'

export const dayIcons = [Atom, Component, Zap, Route, Globe, Workflow, Rocket]
export const moduleIcons = [Atom, CodeXml, Component, Layers3, Zap, FormInput, Route, Globe, Workflow, Database]
export const conceptIcons = {
  spa: Compass, 'building-blocks': Boxes, setup: Package, jsx: Braces, lists: ListOrdered,
  'virtual-dom': GitCompare, 'component-types': Component, props: ArrowRightLeft, composition: LayoutTemplate,
  'state-vs-props': ArrowRightLeft, 'state-updates': Layers3, 'state-effects': Timer,
  refs: Focus, memoization: ListFilter, context: Moon, 'custom-hooks': Plug,
  'rest-spread': CopyPlus, tailwind: Brush, 'controlled-forms': TextCursorInput,
  'uncontrolled-forms': ClipboardCheck, routes: Route, 'nested-routes': LayoutTemplate,
  'fetch-api': Globe, 'axios-api': Cable, 'redux-flow': Workflow,
  'toolkit-slices': Database, 'redux-react': Bell,
}
export { Sparkles }
