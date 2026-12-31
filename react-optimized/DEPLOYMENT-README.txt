DEPLOYMENT — React + WordPress under /projects/g2/reactwp/

Frontend: https://developersprojects.com/projects/g2/reactwp/
Backend:  https://developersprojects.com/projects/g2/reactwp/wp/
Local WordPress remains http://localhost/reactwp/
Use Node.js 24 LTS (project requires >=22.22.0).

1. Extract this source ZIP (not directly into public_html). In the folder
   containing package.json:
      npm ci
      npm run build
   Verify that dist/index.html links assets under /projects/g2/reactwp/assets/.
   dist/.htaccess should contain RewriteBase /projects/g2/reactwp/.
   Production JS and CSS minification remain disabled.

2. Back up the existing destination and old website, including files and database.
   Upload only the CONTENTS of dist/ (index.html, assets/, .htaccess and other
   public files) to public_html/projects/g2/reactwp/ or the equivalent domain
   document root. File Manager may require Show Hidden Files to see .htaccess.
   Do not upload dist/ as a subfolder. Do not remove or overwrite wp/.

3. WordPress must be installed or migrated into:
      public_html/projects/g2/reactwp/wp/
   The source ZIP includes no WordPress core, database, or account plugin.
   If moving the old backend, copy its files and use a separate copied database
   if the old site must remain operational. Do not point both copies at the same
   database while changing site URLs. Back up first.
   In the destination wp-config.php retain correct DB_NAME, DB_USER, DB_PASSWORD,
   DB_HOST, table_prefix, salts and other existing configuration. Check cPanel
   Manage My Databases for actual names and grant the database user access.
   The earlier database error was access denied for DB reactwp; verify the full
   cPanel-prefixed name (e.g. eyeglass_reactwp), not an assumed name.
   Set or update existing definitions (do not duplicate):
      define('WP_HOME', 'https://developersprojects.com/projects/g2/reactwp/wp');
      define('WP_SITEURL', 'https://developersprojects.com/projects/g2/reactwp/wp');
   Alternatively update home and siteurl in the migrated database.
   Use a serialization-aware migration/search-replace tool on the destination
   database for old URLs, after a backup and dry run.
   Save Settings > Permalinks from the destination WordPress admin.
   Preserve any existing WordPress .htaccess security/hosting rules.

4. Preserve the existing WooCommerce and React Shop Account backend (the
   present React source requires its react_shop_* AJAX endpoints). Install no
   new menu plugin: keep the existing child theme functions.php menu endpoint.
   wordpress/header-menu-functions.php is an example to merge only if that
   route is absent. Do not duplicate it if already present.
   Enable the existing COD and shipping settings as required. Do not cache
   account/cart/checkout/session responses. Keep WordPress and React on HTTPS.

5. Verify:
   https://developersprojects.com/projects/g2/reactwp/wp/wp-admin/
   https://developersprojects.com/projects/g2/reactwp/wp/index.php?rest_route=/react/v1/menu
   https://developersprojects.com/projects/g2/reactwp/wp/index.php?rest_route=/wp/v2/posts&per_page=1
   https://developersprojects.com/projects/g2/reactwp/wp/index.php?rest_route=/wc/store/v1/products&per_page=1
   The API URLs should return JSON, not WordPress database errors or HTML.
   Test frontend home, /blog, /shop, /github, route refresh, login/logout,
   side cart and checkout. Verify the customer and order in WordPress.

The supplied archive is React source. Production build, WordPress/database
migration and live integration must be performed and verified on your side.
