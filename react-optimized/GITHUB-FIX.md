# GitHub page fix

- Added GitHub to the fallback header menu and guaranteed React route list, so WordPress does not need a GitHub page or menu item.
- The existing lazy route /github uses the React GitHub component and original public GitHub profile (RajeshKaliaWeb).
- API failures now display an inline retry message instead of replacing the entire layout with a route error.
- Existing WordPress navigation, side cart, account UI, and disabled production JS/CSS minification remain unchanged.

Run npm ci and npm run dev; open /github and check the header on mobile and desktop. For production, npm run build and deploy the contents of dist without replacing the wp folder. Live path: /projects/g2/reactwp/github.
