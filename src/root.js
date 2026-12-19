import React from 'react'
import {MDXProvider} from '@mdx-js/react'
import {StyleSheetManager} from 'styled-components'
import {ThemeProvider} from './theme'
import * as components from './mdx'

// styled-components v6 forwards unknown props to DOM elements, so the
// `sx` prop used by @primer/styled-react's Box would leak into the HTML
// as sx="[object Object]". Keep forwarding it to components (where the
// styled wrapper consumes it) and drop it only for DOM elements.
const shouldForwardProp = (prop, target) => typeof target !== 'string' || prop !== 'sx'

const RootElement = ({element}) => (
  <StyleSheetManager shouldForwardProp={shouldForwardProp}>
    <MDXProvider components={components}>
      <ThemeProvider>{element}</ThemeProvider>
    </MDXProvider>
  </StyleSheetManager>
)

export default RootElement
